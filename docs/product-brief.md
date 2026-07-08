# Product Brief - Creator Deadline Lock

## Problem
The user needs a simple system that creates strong daily pressure to publish one YouTube Short, reduce social media drift, and keep the process lightweight enough for daily use.

## Target user
Content creator (single user in MVP).

## MVP objective
Increase publishing consistency using one measurable target:

- Primary metric: Shorts published per day (1 or 0).

## Decisions already confirmed

1. Pressure style: strong.
2. Main metric: Shorts/day.
3. Calendar automation: yes, via prefilled Google Calendar link.
4. MVP verification: manual assisted (no YouTube API, no OAuth).
5. Delivery focus: immediate daily utility.
6. Build window: 4-6 hours.

## MVP scope

1. Daily status (Completed, Pending, Missed).
2. Manual short submission with URL, channel text, and publication date.
3. Validation rules for URL/channel/date.
4. Automatic penalty suggestion after cutoff.
5. 7-day history and streak.

## Out of scope

1. OAuth integration.
2. Automatic validation against YouTube API.
3. Multi-user and authentication.
4. Cloud sync.

## Success criteria

1. User can log daily completion in < 15 seconds.
2. Missed day creates immediate next-step action (calendar penalty link).
3. User can see last 7 days and current streak without navigation.
