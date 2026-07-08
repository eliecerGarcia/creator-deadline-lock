# Contract: Utility Layer Interfaces

## Purpose
Define behavioral contracts for utility functions that encapsulate MVP business logic.

## Date utilities

### getTodayKey()
Input:
- none

Output:
- local-date string in YYYY-MM-DD

Rules:
- Uses browser local timezone.
- Must not return UTC-normalized date.

### getLastSevenDays(limit)
Input:
- limit: positive integer

Output:
- array of YYYY-MM-DD strings, newest first, length equals limit

Rules:
- Day increments/decrements follow local calendar transitions.

## Submission validation utility

### validateShortSubmission(payload)
Input fields:
- shortUrl: string
- channelName: string
- publishedDate: YYYY-MM-DD
- expectedDate: YYYY-MM-DD

Output:
- success: { ok: true }
- failure: { ok: false, error: string }

Validation rules:
- All input fields required.
- channelName must be non-empty after trim.
- Allowed hosts: youtube.com, www.youtube.com, m.youtube.com, youtu.be.
- Allowed URL path forms:
  - /shorts/{id} for youtube hosts
  - /{id} for youtu.be
- {id} must be non-empty.
- publishedDate must equal expectedDate.

## Calendar link utility

### buildPenaltyCalendarLink({ cutoffHour, penaltyMinutes, reasonDate })
Input:
- cutoffHour: integer 0-23
- penaltyMinutes: positive integer
- reasonDate: YYYY-MM-DD (missed local date)

Output:
- fully qualified Google Calendar template URL

Rules:
- Event must start on local next day at configured cutoff hour (`HH:00:00`).
- Event duration must equal penaltyMinutes.
- Link must include:
  - action=TEMPLATE
  - text describing penalty block and miss date
  - details including reason context
  - dates in Google Calendar format

## Status helper behavior (derived rule)

- Daily status helper must evaluate local cutoff boundary with strict comparison:
  - now < cutoff instant => pending
  - now >= cutoff instant => missed
- completed overrides pending/missed when a valid record for local today exists.

## Non-goals
- No network calls.
- No OAuth token handling.
- No YouTube API checks.
