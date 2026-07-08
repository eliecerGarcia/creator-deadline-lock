# Implementation Plan: Creator Deadline Lock MVP

**Branch**: `[001-creator-deadline-lock-mvp]` | **Date**: 2026-07-07 | **Spec**: [spec.md](./spec.md)

**Input**: Feature specification from `/specs/001-creator-deadline-lock-mvp/spec.md`

## Summary

Deliver a strict MVP React + Vite single-page app for one creator on one device that tracks whether today is Completed, Pending, or Missed based on local cutoff time and valid submission rules, persists settings and entries in localStorage, exposes an immediate Google Calendar penalty link for Missed state, and shows streak plus 7-day history.

This plan intentionally excludes backend services, OAuth, YouTube API verification, and multi-user flows.

Conflict handling rule for this plan: if previous artifacts differ in detail, keep consistency with `spec.md` and Route 1 MVP scope while choosing the simplest implementation that meets acceptance criteria.

## Technical Context

**Language/Version**: JavaScript (ES modules), React 19, Vite 8

**Primary Dependencies**: `react`, `react-dom`, `vite`, `@vitejs/plugin-react`, `oxlint`

**Storage**: Browser localStorage only

**Testing**: Manual MVP acceptance testing + `npm run lint` + `npm run build`

**Target Platform**: Modern desktop/mobile browsers (Chrome/Safari/Edge/Firefox)

**Project Type**: Frontend-only single-page web app

**Performance Goals**:
- Status recomputation visible immediately after settings/submission updates
- Typical interactions complete in under 100ms on standard laptop/mobile hardware
- App usable and responsive at 320px+ width

**Constraints**:
- Strict MVP only (no new feature surface outside accepted stories)
- Browser local timezone is source of truth for today/cutoff checks
- Cutoff boundary uses local `HH:00:00.000` instant for `settings.cutoffHour`
- Offline-capable for core logic except opening Google Calendar link

**Scale/Scope**:
- One creator profile on one device
- One entry max counted per local date
- 7-day history UI with optional deeper lookback for streak computation

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

The file `.specify/memory/constitution.md` is currently a placeholder template with no enforceable project-specific principles. Temporary gates were derived from project docs and feature spec:

1. Scope Gate: PASS
  - Plan enforces strict MVP and explicitly excludes backend/OAuth/YouTube API/multi-user.
2. Architecture Gate: PASS
  - Local-first React + Vite architecture aligned with `docs/architecture-overview.md`.
3. Quality Gate: PASS (plan-level)
  - Includes lint/build checks plus acceptance-criteria-driven manual scenarios.
4. UX/Accessibility Gate: PASS (plan-level)
  - Preserves status-first hierarchy and responsive/accessibility rules from `docs/ui-guidelines.md`.

Post-design re-check: PASS. Phase 0 and Phase 1 artifacts remain within all gates above.

## Technical Decisions (React + Vite)

1. Keep a single orchestrator in `src/App.jsx` and avoid global state libraries for MVP.
2. Keep domain rules in pure helpers under `src/utils` and keep UI components presentation-first.
3. Persist only canonical inputs in localStorage (`settings`, `entriesByDate`); derive status/streak/history/link in memory on each render/state change.
4. Use one localStorage key (`creator-deadline-lock:v1`) with defensive parse and defaults fallback.
5. Recompute status whenever any of these change: current date/time tick source, settings, today's entry.
6. Preserve responsive card layout and accessibility rules from `docs/ui-guidelines.md` without introducing additional design system tooling.

## Implementation Strategy (React + Vite)

1. Keep orchestration in `src/App.jsx`:
  - Load persisted state at startup.
  - Hold canonical state (`settings`, `entriesByDate`, transient messages).
  - Derive `todayKey`, `todayEntry`, `dayStatus`, `streak`, `sevenDayRows`, `penaltyLink` using pure helpers.
2. Keep presentational responsibilities by component:
  - `DailyStatusCard`: status display, settings inputs, penalty CTA, clear-today action.
  - `SubmitShortForm`: controlled inputs and submit intent.
  - `SevenDayHistory`: 7-day list rendering and link affordances.
3. Keep domain logic in utility layer (`src/utils/*.js`) so UI remains thin and behavior is testable by deterministic inputs.
4. Avoid introducing new libraries for MVP unless required by blocked behavior.

## State Model and Data Flow

Canonical state shape:

```json
{
  "settings": {
   "cutoffHour": 20,
   "penaltyMinutes": 60,
   "channelName": ""
  },
  "entriesByDate": {
   "YYYY-MM-DD": {
    "shortUrl": "https://www.youtube.com/shorts/{id}",
    "channelName": "Channel",
    "publishedDate": "YYYY-MM-DD",
    "savedAt": "ISO-8601"
   }
  }
}
```

Data flow:

1. Boot:
  - Read localStorage key.
  - Parse, merge with defaults, and guard against malformed data.
2. Settings update:
  - `DailyStatusCard` emits partial settings update.
  - `App` merges settings and triggers derived recalculation.
3. Submission:
  - `SubmitShortForm` sends payload to `registerTodayShort`.
  - `validateShortSubmission` enforces URL/channel/date constraints.
  - Valid payload overwrites today entry and updates `settings.channelName`.
4. Derived status:
  - Completed if valid entry exists for local today.
  - Pending if no entry and local time is before cutoff instant (`HH:00:00.000`).
  - Missed if no entry and local time is at/after cutoff instant.
5. Persistence:
  - On every canonical state change, serialize to localStorage.

State ownership:
- Persistent state: `settings`, `entriesByDate`.
- Transient UI state: validation messages, success notice, field drafts.
- Derived state (not stored): `todayKey`, `dayStatus`, `streak`, `sevenDayRows`, `penaltyCalendarLink`.

## Utility Layer Responsibilities

1. `src/utils/date.js`
  - Local-date key generation (`YYYY-MM-DD`).
  - Date-window generation for history and streak traversal.
  - Timezone behavior remains browser-local only.
2. `src/utils/shorts.js`
  - Validate submission payload completeness.
  - Validate accepted URL forms only:
    - `youtube.com/shorts/{id}` (including `www`/`m` host variants)
    - `youtu.be/{id}`
  - Enforce non-empty channel name and publication date equals local today.
3. `src/utils/calendar.js`
  - Build deterministic Google Calendar prefill URL.
  - Schedule next-day event starting at configured cutoff hour.
  - Compute end timestamp as start + configured `penaltyMinutes`.
  - Include clear title/details with miss reason date.

## Validation Strategy

1. Submission validations:
  - URL must be HTTPS YouTube Shorts or `youtu.be` with non-empty id.
  - Channel name must be non-empty after trim.
  - Published date must equal browser-local today key.
2. Settings validations:
  - `cutoffHour` integer in range 0-23.
  - `penaltyMinutes` positive integer.
3. Persistence validations:
  - Reject malformed localStorage payloads and recover with defaults.
4. Status validations:
  - `Pending` applies only when now is strictly before cutoff instant.
  - `Missed` applies when now is equal or after cutoff instant.

## localStorage Persistence Strategy

Primary key and versioning:

1. Single key: `creator-deadline-lock:v1`
2. Value: JSON object containing `settings` and `entriesByDate`.
3. Write policy: full-object write on canonical state updates (MVP simplicity).
4. Read policy:
  - Parse with try/catch.
  - If malformed, fallback to defaults and show non-blocking error message.
5. Forward compatibility:
  - Keep `:v1` suffix for explicit migration boundary; future schema changes must increment version and provide migration path.

## Manual MVP Testing Strategy (Acceptance Criteria Driven)

1. Story 1 (Log today and lock completion)
  - Validate successful submission path and immediate Completed state.
  - Validate same-day overwrite behavior still counts one completion.
  - Validate persistence after reload.
2. Story 2 (Cutoff and penalty)
  - Validate Pending before cutoff with no entry.
  - Validate Missed at cutoff boundary with no entry.
  - Validate penalty action opens prefilled next-day Google Calendar link with configured duration.
3. Story 3 (History and streak)
  - Validate 7 rows, newest-first ordering.
  - Validate streak as consecutive Completed days ending today.
  - Validate Missed/no-entry day breaks streak.
4. Non-functional checks
  - Run `npm run lint` and `npm run build`.
  - Verify keyboard navigation, focus visibility, and mobile 320px layout.

## Phased Execution Plan (Executable)

1. Phase 1: Foundation and storage contract
  - Implement/verify canonical state shape and load/save helpers.
  - Wire state initialization and defaults fallback.
  - Exit criteria: app boots from empty/malformed localStorage without crash.
2. Phase 2: Validations and form flow
  - Finalize URL/channel/date validation helpers and form error mapping.
  - Ensure valid same-day submit overwrites today's record only.
  - Exit criteria: valid submit marks day as Completed; invalid submit never promotes status.
3. Phase 3: Status engine, streak and 7-day history
  - Implement deterministic status computation around cutoff boundary.
  - Compute streak ending on today and render exactly 7 rows newest-first.
  - Exit criteria: Pending/Missed/Completed scenarios match `spec.md` rules.
4. Phase 4: Penalty action and calendar link
  - Build prefilled Google Calendar URL for next local day at cutoff hour.
  - Include penalty duration and miss-date context in details/title.
  - Exit criteria: Missed state always exposes a working prefilled link.
5. Phase 5: MVP manual QA and polish
  - Execute quickstart scenarios end-to-end and fix only MVP defects.
  - Run lint/build and perform mobile/accessibility pass.
  - Exit criteria: all manual MVP scenarios pass and scope guardrails remain intact.

## Decision Notes and Resolved Contradictions

1. Prioritized `spec.md` over older wording differences:
  - Kept strict local-time cutoff rule (`now < cutoff` => Pending, `now >= cutoff` => Missed).
2. Clarified calendar contract:
  - Penalty event starts at configured cutoff hour on next local day (not a fixed default hour).
3. Removed non-essential implementation assumptions from planning artifacts:
  - No requirement for 15-minute penalty step increments at plan level.
4. Locked explicit non-goals:
  - No backend, no OAuth, no YouTube API, no multi-user.

## Project Structure

### Documentation (this feature)

```text
specs/001-creator-deadline-lock-mvp/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/
│   ├── state-and-storage-contract.md
│   └── utility-contracts.md
└── tasks.md
```

### Source Code (repository root)

```text
src/
├── App.jsx
├── components/
│   ├── DailyStatusCard.jsx
│   ├── SubmitShortForm.jsx
│   └── SevenDayHistory.jsx
└── utils/
   ├── date.js
   ├── shorts.js
   └── calendar.js
```

**Structure Decision**: Single frontend-only Vite project. Domain rules stay in `src/utils`, component rendering in `src/components`, and state orchestration in `src/App.jsx`.

## Complexity Tracking

No constitution violations requiring justification.

## Open Risks

1. Browser time changes during an active session may create sudden status transitions; mitigated by recomputing on relevant user actions and render cycles.
2. localStorage corruption can reset state to defaults; mitigated with defensive parsing and non-blocking recovery messaging.
3. The workflow step "update agent context" cannot be automated in this repo because `.specify/scripts/bash/update-agent-context.sh` is not present.
