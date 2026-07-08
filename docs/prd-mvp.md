# PRD - MVP

## Product name
Creator Deadline Lock

## Version
MVP Route 1

## Goal
Enable daily publishing discipline for one creator using a strict daily completion rule and immediate penalty scheduling when no Short is registered by cutoff.

## User story
As a creator,
I want to register my daily Short and immediately see if I passed or failed the day,
so that I can keep publishing consistency and reduce procrastination.

## Functional requirements

1. User can set cutoff hour (0-23).
2. User can set penalty duration in minutes.
3. User can submit one record with:
   - short URL
   - channel name
   - publication date
4. App validates:
   - URL belongs to YouTube domain
   - URL format matches a Short-like route
   - channel name has minimum length
   - publication date equals local current day
5. App computes day status:
   - Completed: valid record exists for today
   - Pending: no record and current time < cutoff
   - Missed: no record and current time >= cutoff
6. If status is Missed, app shows prefilled Google Calendar penalty link for next day.
7. App displays:
   - current streak
   - latest 7 days history (newest first)
8. App stores and restores all settings and records from localStorage.

## Non-functional requirements

1. App loads in modern desktop and mobile browsers.
2. Local actions should update UI in real time.
3. No backend dependency in MVP.
4. Basic accessibility: labels, focus states, readable contrast.

## Acceptance criteria

1. When user submits valid data for today, status changes to Completed.
2. When current time is before cutoff and no record exists, status is Pending.
3. When current time reaches cutoff and no record exists, status is Missed.
4. In Missed state, clicking the penalty button opens Google Calendar with prefilled event params.
5. 7-day history reflects stored records accurately.
6. Reloading page preserves data.

## Post-MVP candidates

1. YouTube Data API verification.
2. Google Calendar OAuth event creation.
3. Weekly analytics and trend insights.
4. Optional social app blocker integration (platform-limited feasibility).
