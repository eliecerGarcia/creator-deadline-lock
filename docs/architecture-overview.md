# Architecture Overview

## Scope
MVP Route 1 architecture for local-first operation.

## System context

```mermaid
flowchart LR
    U[Creator] --> UI[React Web App]
    UI --> LS[localStorage]
    UI --> CAL[Google Calendar Prefilled Link]
    CAL --> GCal[Google Calendar Web]
```

## Core modules

1. App shell and state orchestration: src/App.jsx
2. Status and settings UI: src/components/DailyStatusCard.jsx
3. Submission UI: src/components/SubmitShortForm.jsx
4. Weekly history UI: src/components/SevenDayHistory.jsx
5. Date helpers: src/utils/date.js
6. Submission validation: src/utils/shorts.js
7. Calendar prefill builder: src/utils/calendar.js

## Data model (localStorage)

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

## Sequence - daily submission

```mermaid
sequenceDiagram
    participant User
    participant UI as React UI
    participant Validator as validateShortSubmission
    participant Store as localStorage

    User->>UI: Submit short URL + channel + date
    UI->>Validator: Validate payload against rules
    alt valid
        Validator-->>UI: ok
        UI->>Store: Save entry for today
        UI-->>User: Show Completed status
    else invalid
        Validator-->>UI: error message
        UI-->>User: Show inline validation feedback
    end
```

## Sequence - missed day and penalty

```mermaid
sequenceDiagram
    participant Clock as Local Time
    participant UI as React UI
    participant Calendar as Google Calendar

    Clock->>UI: Current time >= cutoff and no entry
    UI-->>UI: Compute status = Missed
    UI-->>User: Show penalty button
    User->>UI: Click penalty action
    UI->>Calendar: Open prefilled URL with next-day event
```
