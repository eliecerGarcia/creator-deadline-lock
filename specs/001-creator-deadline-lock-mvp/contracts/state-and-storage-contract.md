# Contract: State and Storage

## Purpose
Define the canonical client-side state contract and localStorage persistence behavior for MVP Route 1.

## Storage key
- creator-deadline-lock:v1

## Persisted payload

```json
{
  "settings": {
    "cutoffHour": 20,
    "penaltyMinutes": 60,
    "channelName": ""
  },
  "entriesByDate": {
    "2026-07-07": {
      "shortUrl": "https://www.youtube.com/shorts/abc",
      "channelName": "MyChannel",
      "publishedDate": "2026-07-07",
      "savedAt": "2026-07-07T22:00:00.000Z"
    }
  }
}
```

## Required fields
- settings.cutoffHour: integer 0-23
- settings.penaltyMinutes: positive integer
- settings.channelName: string (may be empty initially)
- entriesByDate: object keyed by YYYY-MM-DD

## Read contract
- App must attempt JSON parse on boot.
- If key missing: use defaults.
- If parse fails or shape invalid: fallback to defaults and show non-blocking UI error.

## Write contract
- Persist full state object after canonical state updates.
- Overwrite same date key on repeated valid submissions.

## Compatibility
- Version suffix v1 indicates schema version.
- Any future incompatible schema must use new key suffix and migration logic.
