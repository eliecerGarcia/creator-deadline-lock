# Task Breakdown - MVP Route 1

## Setup and baseline

1. Confirm install and local run.
2. Confirm lint/build commands.

## Core functionality

1. Status engine
   - pending before cutoff
   - missed at/after cutoff
   - completed on valid daily entry

2. Submission validation
   - valid YouTube domain
   - short-like URL format
   - non-empty channel name
   - publication date equals today

3. Persistence
   - write settings and entries to localStorage
   - restore state on reload

4. Penalty calendar link
   - build prefilled link
   - next-day schedule
   - configurable duration

5. Visibility
   - streak calculation
   - 7-day newest-first history

## Testing tasks (manual MVP)

1. Happy path: valid submission marks Completed.
2. Invalid URL path: error shown.
3. Wrong date path: error shown.
4. Missed state path: penalty link visible and opens calendar.
5. Persistence path: reload keeps data.

## Delivery tasks

1. Final docs check.
2. Demo seed preparation.
3. 90-second demo rehearsal.
