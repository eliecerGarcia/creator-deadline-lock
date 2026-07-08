# Research: Creator Deadline Lock MVP

## Decision 1: Frontend architecture will remain React + Vite with local state orchestration in App.jsx

Rationale:
- Existing codebase and dependency graph already match this stack.
- Meets MVP speed objective and keeps implementation within 4-6 hours.
- Avoids introducing tooling overhead or migration risk.

Alternatives considered:
- Introduce global state library (rejected: unnecessary for single-page, single-profile scope).
- Re-structure into feature folders now (rejected: no direct user-value gain for MVP).

## Decision 2: Canonical state shape will include only settings and entriesByDate

Rationale:
- Directly maps to MVP entities from the feature spec.
- Keeps persisted data compact and understandable.
- Supports deterministic derived status/streak/history computation.

Alternatives considered:
- Persist derived status/streak fields (rejected: duplicated state increases drift risk).
- Store entries as array only (rejected: date-key lookup is slower and less direct).

## Decision 3: Derived values (status, streak, seven-day rows, penalty URL) will be computed, not persisted

Rationale:
- Enforces single source of truth.
- Guarantees recalculation after settings or time changes.
- Simplifies migration because only canonical user inputs are stored.

Alternatives considered:
- Persist daily status snapshots (rejected: brittle around cutoff and timezone boundaries).

## Decision 4: Utility layer owns all business rules

Rationale:
- Keeps React components focused on rendering and interaction.
- Centralizes rule changes for URL/date/cutoff/streak behavior.
- Aligns with coding guidelines requiring pure utilities where possible.

Alternatives considered:
- Keep validation and date logic inline in components (rejected: harder to reason about and test).

## Decision 5: localStorage will use one versioned key creator-deadline-lock:v1

Rationale:
- Single read/write path is straightforward for MVP.
- Version suffix enables future non-breaking or migration-aware evolution.
- Works offline and meets persistence requirement without backend.

Alternatives considered:
- Multiple keys per concern (rejected: added complexity and partial-write risks).
- sessionStorage (rejected: does not survive browser refresh/session close).

## Decision 6: Manual testing will be acceptance-criteria-driven and mapped to user stories

Rationale:
- MVP requires confidence in behavior, not broad automation setup.
- Explicit scenario mapping reduces miss risk before demo.
- Combined with lint/build checks, gives practical quality gate for current timeline.

Alternatives considered:
- Add full automated test suite now (rejected: likely exceeds 4-6 hour execution window).

## Decision 7: Hard scope lock will be enforced in plan artifacts

Rationale:
- Product constraints explicitly prohibit backend, OAuth, YouTube API, and multi-user.
- Scope discipline protects timeline and demo reliability.

Alternatives considered:
- Add optional API integration stubs (rejected: unnecessary complexity outside MVP).

## Decision 8: Penalty calendar event starts at configured cutoffHour on next local day

Rationale:
- `spec.md` requires calendar penalty generation tied to configured cutoff and duration.
- Keeps behavior deterministic and aligned with strict pressure model.

Alternatives considered:
- Fixed default event hour unrelated to cutoff (rejected: conflicts with MVP rules).

## Decision 9: No penaltyMinutes step granularity requirement in planning contracts

Rationale:
- MVP requirements only require positive integer minutes.
- UI can still suggest increments, but core contracts should not over-constrain beyond spec.

Alternatives considered:
- Enforce 15-minute-only values globally (rejected: extra constraint not required by MVP acceptance criteria).