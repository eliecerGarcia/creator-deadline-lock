# Functional Requirements - Creator Deadline Lock

## Purpose
This document defines the core functional behavior of the app in clear, testable terms.

## Core Functional Requirements

1. The app must let the user configure a daily cutoff time.
2. The app must let the user configure a penalty duration in minutes.
3. The app must let the user submit one daily Short record with these fields:
   - YouTube Short URL
   - Channel name
   - Publication date
4. The app must validate that the submitted URL is a valid YouTube Short URL format.
5. The app must validate that the channel name is not empty.
6. The app must validate that the publication date equals the current day (local timezone).
7. The app must store all settings and submissions in localStorage so data persists after refresh.
8. The app must compute and display one daily status:
   - Completed: a valid record exists for today.
   - Pending: no valid record yet and current time is before cutoff.
   - Missed: no valid record and current time is at or after cutoff.
9. When status is Missed, the app must show a button/link that opens Google Calendar with a prefilled penalty event for the next day.
10. The app must display the current streak (consecutive completed days).
11. The app must display a 7-day history view with one result per day.
12. The 7-day history must be ordered by date, newest day first.

## Non-Functional Boundaries (MVP)

1. No OAuth integration with Google Calendar.
2. No real verification against YouTube API.
3. No multi-user account system.
4. No cloud synchronization.
