# Copilot Prompt - MVP Route 1

Use this exact prompt in Copilot Agent mode when you want to continue implementation safely.

## Prompt

Build and refine the Creator Deadline Lock MVP using only Route 1 scope.

Context files to follow strictly:
- docs/functional-requirements.md
- docs/mvp-spec.md
- docs/prd-mvp.md
- docs/ui-guidelines.md
- docs/testing-guidelines.md
- docs/coding-guidelines.md
- docs/architecture-overview.md
- docs/task-breakdown.md
- docs/qa-checklist.md

Rules:
1. Do not add OAuth.
2. Do not call YouTube API.
3. Do not add backend.
4. Keep localStorage model stable.
5. Prefer small changes and validate after each change.

Execution steps:
1. Propose a short plan.
2. Implement missing MVP items only.
3. Run lint and build.
4. Validate with qa-checklist and report pass/fail.
5. Provide a concise summary grouped by file changed.
