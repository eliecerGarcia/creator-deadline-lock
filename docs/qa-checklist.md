# QA Checklist - MVP

## Environment checks

1. App starts with npm run dev.
2. Lint passes with npm run lint.
3. Build passes with npm run build.

## Functional checks

1. Default state before submission:
   - shows Pending before cutoff.
2. Valid submission:
   - accepted and saved.
   - status changes to Completed.
3. Invalid submission:
   - invalid URL is rejected.
   - empty/short channel name is rejected.
   - wrong publication date is rejected.
4. Missed state:
   - with no entry and at/after cutoff, status is Missed.
   - penalty calendar button is visible.
5. Calendar action:
   - clicking button opens Google Calendar with prefilled event parameters.
6. Weekly history:
   - latest 7 days are shown.
   - records align with entered data.
7. Streak:
   - increments on consecutive completed days.

## Persistence checks

1. Refresh page and confirm records persist.
2. Settings (cutoff, penalty, channel) persist.

## UX checks

1. Labels are visible for every input.
2. Buttons have visible focus and hover states.
3. Layout works on mobile width and desktop.

## Demo readiness checks

1. One completed-day scenario prepared.
2. One missed-day scenario prepared.
3. Penalty link scenario prepared.
