# Feature Specification: Creator Deadline Lock MVP - Ruta 1

**Feature Branch**: `[001-creator-deadline-lock-mvp]`

**Created**: 2026-07-07

**Status**: Draft

**Input**: User description: "Create or update the feature specification for Creator Deadline Lock MVP - Ruta 1 using docs/mvp-spec.md, docs/prd-mvp.md, docs/functional-requirements.md, and docs/product-brief.md with strict MVP constraints."

## Objetivos

- Incrementar la disciplina diaria de publicacion de Shorts para un unico creador.
- Forzar una decision diaria clara antes y despues de la hora de corte (cutoff): cumplimiento o incumplimiento.
- Proveer accion inmediata tras incumplimiento mediante enlace prellenado de penalizacion en Google Calendar.
- Mantener uso diario liviano, sin dependencias de backend ni integraciones de autenticacion.

## Reglas de Negocio

1. Un dia cuenta como Completed solo si existe un registro valido para la fecha local de hoy.
2. Un registro valido requiere URL de YouTube Short aceptada, nombre de canal no vacio y fecha de publicacion igual a hoy (zona horaria local del navegador al momento de evaluar, sin selector manual de timezone en MVP).
3. Si no existe registro valido y la hora actual local es menor al cutoff, el estado es Pending.
4. Si no existe registro valido y la hora actual local es mayor o igual al cutoff efectivo del dia (HH:00:00.000 local), el estado es Missed.
5. Cuando el estado es Missed, se debe exponer accion de penalizacion con enlace prellenado de Google Calendar para el dia local siguiente, iniciando en la hora cutoff configurada y usando duracion configurada.
6. La racha se calcula como dias Completed consecutivos terminando en hoy; cualquier dia no Completed rompe la racha.
7. El historial de 7 dias muestra exactamente un resultado por dia calendario, en orden del mas reciente al mas antiguo.
8. El alcance MVP queda restringido a uso local de un usuario: sin backend, sin OAuth, sin YouTube API y sin multiusuario.

## Clarifications

### Session 2026-07-07

- Q: Timezone y definicion de "hoy" para todas las evaluaciones? -> A: Se usa siempre la zona horaria local del navegador en el momento de cada evaluacion; "hoy" es la fecha calendario local (YYYY-MM-DD) calculada en ese instante.
- Q: Comportamiento exacto en el minuto de cutoff? -> A: Con cutoff por hora (0-23), el umbral efectivo es HH:00:00.000 local; si no hay registro valido, Pending aplica solo para now < cutoff y Missed para now >= cutoff.
- Q: Formato exacto de URL Short aceptada? -> A: Solo URLs HTTPS con host youtube.com, www.youtube.com o m.youtube.com y ruta /shorts/{id}, o host youtu.be con ruta /{id}; {id} no vacio; dominios no YouTube se rechazan.
- Q: Regla de racha cuando hay dias faltantes? -> A: La racha cuenta dias Completed consecutivos terminando en hoy; si hoy no es Completed, la racha es 0; cualquier dia Missed o sin registro rompe la continuidad al recorrer hacia atras.
- Q: Como se construye el enlace de penalizacion en Google Calendar? -> A: Debe ser un enlace prellenado con action=TEMPLATE para un evento del dia local siguiente, inicio en la hora cutoff configurada, fin = inicio + penaltyMinutes, titulo claro y detalles que incluyan la fecha incumplida.

## Flujos Principales

1. Configuracion inicial:
  1. Usuario define cutoff y duracion de penalizacion.
  2. Sistema guarda configuracion para reutilizacion futura.
2. Registro diario exitoso:
  1. Usuario ingresa URL, canal y fecha de hoy.
  2. Sistema valida reglas de formato y fecha.
  3. Sistema marca estado Completed y actualiza racha e historial.
3. Evaluacion por cutoff sin registro:
  1. Sistema evalua ausencia de registro valido para hoy.
  2. Antes del cutoff muestra Pending; al llegar o superar cutoff muestra Missed.
  3. En Missed, sistema habilita accion de penalizacion (enlace de calendario).
4. Reapertura de la app:
  1. Sistema restaura datos guardados.
  2. Sistema recalcula estado de hoy, racha e historial de 7 dias.

## Flujos de Error

1. URL invalida o dominio no permitido:
  1. Sistema rechaza envio.
  2. Muestra feedback claro de validacion.
  3. No cambia estado a Completed.
2. Nombre de canal vacio:
  1. Sistema rechaza envio.
  2. Solicita correccion del campo.
  3. No altera racha ni historial de forma incorrecta.
3. Fecha distinta de hoy:
  1. Sistema rechaza envio por incumplir regla diaria.
  2. Mantiene estado calculado segun cutoff y registros validos.
4. Datos inexistentes o recarga del navegador:
  1. Sistema conserva operacion con datos locales disponibles.
  2. Si no hay registro valido, estado se determina solo por cutoff.

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Log Today and Lock Completion (Priority: P1)

As a single creator, I log one valid Short for today so the day is marked as completed and my streak can continue.

**Why this priority**: Daily completion is the core user value and the main metric (Shorts/day).

**Independent Test**: Can be fully tested by configuring cutoff, submitting one valid record for today, and verifying the day becomes Completed and persists after reload.

**Acceptance Scenarios**:

1. **Given** cutoff time is configured and current time is before or after cutoff, **When** the user submits a valid YouTube Short URL, non-empty channel name, and publication date equal to local today, **Then** the day status becomes Completed immediately.
2. **Given** a valid completion exists for local today, **When** the app is reloaded on the same device, **Then** the completion remains visible and the status remains Completed.
3. **Given** a completion already exists for local today, **When** the user submits another valid record for local today, **Then** only one completion is counted for the day and the latest valid submission is shown.

---

### User Story 2 - Detect Missed Day at Cutoff and Trigger Penalty Action (Priority: P1)

As a single creator, I need strict status changes around cutoff so I immediately know when I failed and what to do next.

**Why this priority**: The pressure mechanism depends on deterministic cutoff behavior and immediate penalty action.

**Independent Test**: Can be tested without historical data by checking status before cutoff, exactly at cutoff, and after cutoff with no valid submission.

**Acceptance Scenarios**:

1. **Given** no valid completion for local today and current local time is before cutoff, **When** status is calculated, **Then** status is Pending.
2. **Given** no valid completion for local today and current local time is exactly equal to cutoff, **When** status is calculated, **Then** status is Missed.
3. **Given** status is Missed, **When** the user selects penalty action, **Then** a prefilled Google Calendar event link opens for the next local day using configured penalty duration.

---

### User Story 3 - Review 7-Day History and Current Streak (Priority: P2)

As a single creator, I want a compact 7-day history and streak so I can verify recent consistency in one glance.

**Why this priority**: Visibility reinforces discipline but depends on core status and submission logic.

**Independent Test**: Can be tested by preparing records across recent dates and verifying order, statuses, and streak calculation.

**Acceptance Scenarios**:

1. **Given** records and statuses exist for recent days, **When** the user opens the app, **Then** the latest 7 calendar days are shown newest first with one status per day.
2. **Given** consecutive Completed days up to today, **When** streak is shown, **Then** streak equals the count of consecutive Completed days ending on today.
3. **Given** a Missed day appears in the recent sequence, **When** streak is shown, **Then** the streak resets and counts only consecutive Completed days after the most recent Missed day.
4. **Given** any day in the sequence is not Completed (including no-entry days), **When** streak is shown, **Then** that day breaks the streak.

---

### Edge Cases

- What happens when current time equals cutoff exactly: status transitions to Missed if no valid completion exists.
- What happens within the cutoff minute boundary: at HH:00:00.000 local and any later instant of that minute/day, no-entry status is Missed.
- What happens when URL is not a valid YouTube Short format: submission is rejected with clear validation feedback and no status promotion to Completed.
- What happens when URL is a non-YouTube domain or has an empty video id token: submission is rejected with clear validation feedback and no status promotion to Completed.
- What happens when channel name is empty: submission is rejected and existing day status remains unchanged.
- What happens when publication date is not local today: submission is rejected and does not count toward completion.
- What happens when user has no data for a day in the 7-day window: that day still appears in history with computed status (Completed, Pending, or Missed based on rules).
- What happens when today has no completion but previous days were completed: streak shown is 0 because streak must end on today.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST support one creator profile on one device without sign-in or account management.
- **FR-002**: System MUST allow the user to configure a daily cutoff hour in local time (0-23).
- **FR-003**: System MUST allow the user to configure penalty duration in minutes.
- **FR-004**: System MUST allow the user to submit one daily Short record containing URL, channel name, and publication date.
- **FR-005**: System MUST accept only HTTPS URL patterns with allowed hosts: `youtube.com`, `www.youtube.com`, `m.youtube.com` using path `/shorts/{id}`, and `youtu.be/{id}`, where `{id}` is a non-empty token; non-YouTube domains MUST be rejected.
- **FR-006**: System MUST require channel name to be non-empty.
- **FR-007**: System MUST accept a record only when publication date equals local today in the browser local timezone at evaluation time.
- **FR-008**: System MUST compute daily status using strict rules in browser local timezone, where the effective cutoff instant is local `HH:00:00.000` from configured cutoff hour:
  - Completed: at least one valid record exists for local today.
  - Pending: no valid record exists and current local time is before cutoff.
  - Missed: no valid record exists and current local time is greater than or equal to cutoff.
- **FR-009**: System MUST update status immediately after valid submission or relevant setting changes.
- **FR-010**: System MUST provide an immediate penalty action when status is Missed by exposing a prefilled Google Calendar template link (`action=TEMPLATE`) for the next local day, starting at the configured cutoff hour and ending after configured penalty duration, with a clear title and description that includes the missed date and miss reason.
- **FR-011**: System MUST show current streak as the number of consecutive Completed days ending on local today; if local today is not Completed then streak MUST be 0, and any Missed or no-entry day MUST break the streak.
- **FR-012**: System MUST show a 7-day history with exactly one entry per calendar day, ordered newest first.
- **FR-013**: System MUST preserve configured settings and daily records across browser refreshes on the same device.
- **FR-014**: System MUST remain fully functional without backend services, external authentication, or external publishing-data verification.

### Key Entities *(include if feature involves data)*

- **Daily Record**: User-entered completion candidate for a specific date; includes short URL, channel name, publication date, and capture timestamp.
- **Daily Status**: Computed outcome for a calendar day (Completed, Pending, Missed) derived from cutoff and valid record presence.
- **User Settings**: Cutoff hour and penalty duration used to evaluate day outcome and construct penalty action.
- **Seven-Day History Entry**: One normalized day-level result combining date, computed status, and whether a valid completion exists.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: In usability checks, the creator can log a valid daily completion in 15 seconds or less.
- **SC-002**: In status-boundary checks, 100% of no-record test cases before cutoff evaluate to Pending, and 100% at-or-after cutoff evaluate to Missed.
- **SC-003**: In Missed-state checks, the penalty action is available immediately and opens a prefilled next-day calendar event in 100% of tested runs.
- **SC-004**: In history checks, the interface shows exactly 7 day entries in newest-first order with correct day-level status mapping for all test datasets.
- **SC-005**: In persistence checks on the same device, settings and records remain available after page reload in 100% of tested runs.

## Conflict Resolution Notes

- Priority rule applied: when source documents conflict or differ in detail, `docs/mvp-spec.md` is treated as ground truth.
- Resolution 1: Validation strictness for channel name uses non-empty requirement from `docs/mvp-spec.md` and `docs/functional-requirements.md`; PRD mention of minimum length is interpreted as non-empty for MVP.
- Resolution 2: Completion rule uses publication date equal to current local day exactly as defined in `docs/mvp-spec.md`.
- Resolution 3: Scope boundaries are constrained to strict MVP Route 1: no backend, no OAuth, no YouTube API verification, no multi-user support.
- Resolution 4: Where wording differs between "strict daily completion" (PRD) and "manual assisted verification" (mvp-spec/product-brief), MVP resolves to strict status logic with manual user-provided evidence only (no external verification service).

## Assumptions

- One creator uses the app in a single local timezone context.
- The calendar penalty action opens in a browser where Google Calendar is reachable.
- If multiple valid submissions occur on the same day, only one day completion is counted.
- Days are treated as calendar-day boundaries in browser local time, and "today" is evaluated as the local calendar date at evaluation time.
- MVP does not provide timezone override; device/browser local timezone is the only reference clock.
