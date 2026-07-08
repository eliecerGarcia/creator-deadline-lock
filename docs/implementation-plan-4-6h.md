# Implementation Plan (4-6 hours)

## Delivery strategy
Build only the strict Route 1 scope and optimize for a stable demo on Wednesday.

## Timeline by 60-minute blocks

1. Block 1 (60m):
   - Verify scaffold runs
   - Confirm data model in localStorage
   - Align state transitions (Completed/Pending/Missed)

2. Block 2 (60m):
   - Finalize submission validation rules
   - Add clear error messages per invalid input

3. Block 3 (60m):
   - Finalize cutoff logic and missed behavior
   - Verify streak and 7-day history calculations

4. Block 4 (60m):
   - Verify Google Calendar prefilled link
   - Confirm next-day scheduling and penalty duration

5. Block 5 (60m):
   - QA pass with checklist
   - Fix edge cases and polish copy

6. Block 6 (optional, 30-60m):
   - Demo data preparation
   - Rehearse 90s script

## Scope guardrails

1. Do not add backend.
2. Do not add OAuth.
3. Do not add YouTube API.
4. Do not add extra features not in PRD.

## Definition of done

1. Lint and build pass.
2. All acceptance criteria in PRD verified manually.
3. Demo script can be executed end-to-end in under 90 seconds.
