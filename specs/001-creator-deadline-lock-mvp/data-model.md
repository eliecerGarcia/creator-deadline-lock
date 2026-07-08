# Data Model: Creator Deadline Lock MVP

## 1. UserSettings

Fields:
- cutoffHour: number (integer 0-23, required)
- penaltyMinutes: number (integer > 0, required)
- channelName: string (trimmed non-empty for successful submission; may be empty before first successful save)

Validation rules:
- cutoffHour must remain within local-day hour bounds (0-23).
- penaltyMinutes must be a positive integer.
- channelName is required for valid submission flow.

## 2. DailyRecord

Fields:
- shortUrl: string (required)
- channelName: string (required)
- publishedDate: string in YYYY-MM-DD (required)
- savedAt: string ISO-8601 timestamp (required)

Validation rules:
- shortUrl must be one of:
  - https://youtube.com/shorts/{id}
  - https://www.youtube.com/shorts/{id}
  - https://m.youtube.com/shorts/{id}
  - https://youtu.be/{id}
- URL video id/path token must be non-empty.
- channelName must be non-empty after trim.
- publishedDate must equal local today key at evaluation time.

Cardinality:
- At most one counted DailyRecord per calendar date key.
- Same-day re-submission overwrites displayed record but still counts as one completion for that date.

## 3. DailyStatus (derived)

Enum values:
- completed
- pending
- missed

Derivation inputs:
- todayKey
- entriesByDate[todayKey] presence
- current local instant
- settings.cutoffHour

State rule:
- completed: valid entry exists for todayKey.
- pending: no entry for todayKey and now is before local cutoff instant `HH:00:00.000`.
- missed: no entry for todayKey and now is at/after local cutoff instant.

State transition model:
- pending -> completed: valid same-day submission.
- pending -> missed: local time reaches cutoff with no valid submission.
- missed -> completed: valid submission later for today (allowed by current MVP rules because completion is based on valid today record).
- completed -> pending or missed: record removed (clear action), then recompute by time/cutoff.

## 4. SevenDayHistoryEntry (derived)

Fields:
- day: YYYY-MM-DD
- status: completed | pending | missed
- hasEntry: boolean
- entry: DailyRecord | null

Rules:
- Exactly seven entries shown, newest first.
- One normalized row per day even when no entry exists.

## 5. Streak (derived)

Definition:
- Number of consecutive completed days ending on local today.

Rules:
- Any missed or no-entry day breaks the streak.
- Computed from date sequence traversal rather than persisted.
- If today is not completed, streak is 0.

## Relationships

- UserSettings influences DailyStatus and calendar penalty URL generation.
- DailyRecord existence by day determines DailyStatus and contributes to SevenDayHistoryEntry and Streak.
- SevenDayHistoryEntry and Streak are read models derived from UserSettings + DailyRecord set.

## Storage Mapping

Persisted root object:

- settings: UserSettings
- entriesByDate: map of dateKey -> DailyRecord

Not persisted:
- DailyStatus
- SevenDayHistoryEntry list
- streak

## Scope Locks

- No backend entities.
- No OAuth/session tokens.
- No YouTube API metadata entities.
