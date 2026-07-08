# Quickstart: MVP Validation Guide

## Goal
Validate Creator Deadline Lock MVP end-to-end against acceptance criteria in spec.md using manual checks.

## Prerequisites
- Node.js installed
- Dependencies installed (`npm install`)
- Browser available (Chrome/Safari/Edge/Firefox)

## Run

1. Start app:

```bash
npm run dev
```

2. Optional quality gates before/after validation:

```bash
npm run lint
npm run build
```

## Test Data
Use realistic values:
- Valid short URL: https://www.youtube.com/shorts/abc123
- Alternate valid short URL: https://youtu.be/abc123
- Invalid URL examples:
  - https://vimeo.com/123
  - https://www.youtube.com/watch?v=abc123
- Channel name: MyChannel
- Published date: local today shown by app

## Scenario Set A: Story 1 (FR-004, FR-005, FR-006, FR-007, FR-009, FR-013)

1. Open app and set cutoff hour and penalty minutes.
2. Submit valid URL + non-empty channel + today date.
3. Expected:
- Status changes immediately to Completed.
- Success feedback appears.
- Today row shows as completed.
4. Reload page.
5. Expected:
- Saved entry and settings remain.
- Status still Completed.
6. Submit another valid record for same day.
7. Expected:
- Day still counts once as completed.
- Latest valid value is displayed.

## Scenario Set B: Story 2 (FR-008, FR-010)

1. Ensure no entry exists for today (use clear action if needed).
2. Set cutoff hour greater than current local hour.
3. Expected: status is Pending.
4. Set cutoff hour equal to current local hour.
5. Expected: status is Missed because now is at/after local cutoff instant `HH:00:00.000`.
6. Click penalty action.
7. Expected:
- Google Calendar opens with prefilled template.
- Date is next local day.
- Start hour equals configured cutoff hour.
- Duration equals configured penaltyMinutes.
- Title/details include miss context.

## Scenario Set C: Story 3 (FR-011, FR-012)

1. Prepare consecutive completed entries ending today.
2. Expected:
- Streak equals number of consecutive completed days ending today.
3. Remove one middle day to create break or leave as no-entry day.
4. Expected:
- Streak breaks at first non-completed day.
5. Verify history panel.
6. Expected:
- Exactly 7 rows.
- Newest-first order.
- One status per day.

## Scope Guard Checks
Confirm the implementation does not include:
- Backend/API service
- OAuth/authentication
- YouTube Data API integration
- Multi-user account handling

## MVP Manual Test Exit Criteria

1. All scenario sets (A, B, C) pass without contradictory results.
2. `npm run lint` passes with no blocking issues.
3. `npm run build` completes successfully.
4. Scope guard checks remain true after fixes.

## Traceability References
- Data model: data-model.md
- Utility/state contracts: contracts/state-and-storage-contract.md and contracts/utility-contracts.md
- Feature requirements and acceptance scenarios: spec.md
