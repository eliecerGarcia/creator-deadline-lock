# Coding Guidelines - Creator Deadline Lock

## Purpose
This document defines the coding style and quality principles for the project. It is intended to keep the codebase consistent, readable, and easy to maintain as the app evolves.

## Coding Philosophy

We prefer simple, explicit code over clever abstractions. Changes should be small, purposeful, and easy to review. New code should fit the existing structure and naming patterns unless there is a clear reason to improve them. The goal is long-term maintainability, not short-term speed at the cost of clarity.

## Formatting and Readability

Use consistent formatting across all files and avoid unrelated style-only changes in feature commits. Keep functions focused on a single responsibility and avoid very large components or utility modules. Favor descriptive names for variables, functions, and component props so intent is obvious without extra comments.

Write comments only when they add context that is not obvious from the code itself, such as business rules or non-trivial edge case handling. Remove dead code instead of leaving commented-out blocks.

## Imports and Module Organization

Keep imports organized and stable. Group imports by category in this order when practical:
1. External dependencies (for example React or third-party packages)
2. Internal modules (components, utilities, constants)
3. Relative styles/assets

Avoid circular dependencies and deep cross-module coupling. Utilities should remain pure whenever possible, and UI components should avoid embedding business logic that belongs in utility functions.

## React and Frontend Practices

Prefer functional components and clear prop interfaces. Keep state as local as possible and lift it only when needed for shared behavior. Derive values from state instead of duplicating state.

When rendering lists, use stable keys from data rather than index keys when possible. Keep event handlers small and extract complex logic into utility functions.

## DRY and Reuse

Apply the DRY principle thoughtfully: avoid copy/paste logic, but do not over-abstract too early. Extract shared logic when duplication appears in multiple places or when the intent becomes clearer through reuse.

Reusable code should have a clear owner location (for example `src/utils/` for pure helpers) and predictable naming.

## Error Handling and Edge Cases

Validate user input at boundaries (form submission and utility validators). Handle invalid or missing data defensively, especially when reading from localStorage.

Prefer explicit error and fallback paths over silent failures. User-facing failures should surface clear messages when applicable.

## Linting and Code Quality Gates

Use Oxlint as the baseline linter and keep the repository lint-clean.

- Run `npm run lint` before opening or merging changes.
- Treat lint warnings and errors as quality signals, not optional suggestions.
- If a rule must be bypassed, keep the scope minimal and document why.

## Change Scope and Maintainability

Keep pull-request scope focused: one feature, fix, or refactor theme at a time. Avoid mixing broad refactors with behavioral changes unless necessary.

When changing behavior, update related tests and documentation. Code should be easy for a new contributor to understand by reading the relevant file and nearby utilities.

## Definition of Done (Coding Quality)

A coding task is considered complete when:
1. The implementation follows functional requirements and UI/testing guidelines.
2. The code is readable, consistent, and free of obvious duplication.
3. Linting passes locally.
4. Related tests and docs are updated when behavior changes.
