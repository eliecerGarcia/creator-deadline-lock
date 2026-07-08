# UI Guidelines - Creator Deadline Lock

## Purpose
This document defines the core UI rules that all screens and components must follow.

## Design Direction

1. The interface must feel calm, focused, and action-oriented for daily check-ins.
2. The visual hierarchy must prioritize today status first, then submission form, then 7-day history.
3. The UI must avoid visual clutter: only show essential actions for the current step.

## Component and Layout Rules

1. Build UI as reusable React components with consistent spacing and typography tokens.
2. Use card-based sections for:
   - Daily status
   - Short submission form
   - Weekly history
3. Primary actions (for example, submit, save settings) must use the same button style across the app.
4. Secondary actions (for example, cancel, reset) must be visually distinct from primary actions.
5. Critical actions and states (for example, Missed status) must use clear emphasis and warning color contrast.
6. Layout must be responsive from mobile (320px+) to desktop widths without horizontal scrolling.

## Color and Typography

1. Define colors using CSS variables or shared theme tokens.
2. Use one primary brand color, one accent color, and semantic colors for success, warning, and error.
3. Do not rely on color alone to communicate status; include icons or labels.
4. Keep body text readable with sufficient line-height and contrast.
5. Use a consistent type scale for headings, labels, and body text.

## Buttons and Form Behavior

1. Buttons must have visible states: default, hover, focus, active, disabled.
2. Input fields must have labels (not placeholders alone) and helper/error text when needed.
3. Validation errors must appear inline next to the relevant field.
4. The submit action must be disabled only when required fields are invalid or empty.
5. Loading and success feedback must be explicit after submit.

## Accessibility Requirements

1. Meet WCAG 2.1 AA contrast standards for text and interactive elements.
2. All interactive controls must be keyboard accessible.
3. Visible focus indicators are required for links, buttons, and form fields.
4. Every form input must have an associated accessible label.
5. Status messages (Completed, Pending, Missed) must be announced clearly to assistive technologies.
6. Touch targets must be at least 44x44 CSS pixels on mobile.

## Motion and Feedback

1. Use subtle transitions (150-250ms) for state changes and hover/focus interactions.
2. Avoid heavy animations that delay task completion.
3. Motion must support clarity, not decoration.
