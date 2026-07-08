# Testing Guidelines - Creator Deadline Lock

## Purpose
This document defines required testing principles for all code changes.

## General Principles

1. All new features and bug fixes must include appropriate automated tests.
2. Tests must be maintainable, readable, and deterministic.
3. All tests must be isolated and independent.
4. Each test must arrange its own data and must not rely on execution order.
5. Setup and teardown hooks are required where shared setup is needed, and tests must pass on repeated runs.

## Unit Testing Standards

1. Use Jest for unit tests.
2. Unit tests must validate individual functions and React components in isolation.
3. Unit test file names must use `*.test.js` or `*.test.ts`.
4. Unit test files should be named after what they test.
5. Example naming: `app.test.js` for `app.js`.
6. Frontend unit tests in this repository should be placed in `src/__tests__/`.
7. If a backend package is introduced, backend unit tests should be placed in `packages/backend/__tests__/`.
8. If a frontend package structure is introduced later, frontend unit tests should be placed in `packages/frontend/src/__tests__/`.

## Integration Testing Standards

1. Use Jest + Supertest for backend API integration tests.
2. Integration tests must exercise real HTTP requests against backend endpoints.
3. Integration test file names must use `*.test.js` or `*.test.ts`.
4. Integration test files should be named based on the API area they validate.
5. Example naming: `todos-api.test.js` for TODO endpoints.
6. If backend exists, integration tests must be placed in `packages/backend/__tests__/integration/`.

## End-to-End (E2E) Testing Standards

1. Use Playwright for E2E tests.
2. E2E tests must validate complete UI workflows through browser automation.
3. E2E test files must be placed in `tests/e2e/`.
4. E2E test file names must use `*.spec.js` or `*.spec.ts`.
5. E2E test files should be named by user journey.
6. Example naming: `todo-workflow.spec.js`.
7. Playwright tests must run in one browser only.
8. Playwright tests must use the Page Object Model (POM) pattern.
9. Limit E2E coverage to 5-8 critical user journeys, focusing on happy paths and key edge cases.

## Port Configuration Requirements

1. Port configuration must always use environment variables with sensible defaults.
2. Backend services must use this pattern: `const PORT = process.env.PORT || 3030;`.
3. Frontend dev servers should use port 3000 by default when configured for React app conventions, and allow override via `PORT` environment variable.
4. Port behavior must remain CI/CD-friendly so workflows can dynamically set and detect ports.

## Quality Bar

1. Prefer stable selectors and explicit assertions over brittle timing-based checks.
2. Keep test scope focused: one clear behavior per test when possible.
3. Avoid duplicated setup by extracting shared helpers without hiding intent.
4. Update existing tests when behavior changes; do not leave outdated expectations.
