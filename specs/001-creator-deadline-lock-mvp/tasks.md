# Tasks: Creator Deadline Lock MVP - Ruta 1

**Input**: Design documents from `/specs/001-creator-deadline-lock-mvp/`

**Prerequisites**: plan.md (required), spec.md (required), research.md, data-model.md, contracts/, docs/task-breakdown.md, docs/testing-guidelines.md, docs/qa-checklist.md

**Scope Guard (non-goals)**: MVP estricto. Excluir backend/API, OAuth/autenticacion, YouTube Data API y multiusuario.

**Timebox**: Planificado para entregabilidad en 4-6h con enfoque en secuencia critica y validaciones de alto riesgo.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Dejar entorno y base de pruebas listos para iterar rapido sin desbordar alcance.

- [ ] T001 Confirmar baseline de ejecucion en package.json y README.md | Objetivo concreto: verificar que dev/lint/build funcionan antes de cambios funcionales | Archivos probables a tocar: package.json, README.md | Criterio de terminado: `npm install`, `npm run dev`, `npm run lint` y `npm run build` ejecutan sin errores bloqueantes | Validacion manual minima: abrir la app y confirmar que renderiza pantalla inicial.
- [ ] T002 Configurar pruebas minimas obligatorias en package.json y src/__tests__/setup.test.js | Objetivo concreto: habilitar Jest para unit/component tests segun guia de testing sin sobrecargar el MVP | Archivos probables a tocar: package.json, src/__tests__/setup.test.js | Criterio de terminado: existe script `test` y al menos 1 prueba smoke pasando en local | Validacion manual minima: ejecutar `npm run test` y observar resultado green.
- [ ] T003 [P] Configurar smoke E2E de un solo journey en tests/e2e/mvp-smoke.spec.js | Objetivo concreto: cumplir cobertura critica de flujo principal con Playwright en un solo navegador | Archivos probables a tocar: package.json, tests/e2e/mvp-smoke.spec.js | Criterio de terminado: script E2E corre un journey (carga app + submit valido basico) sin flakes | Validacion manual minima: ejecutar script E2E y confirmar corrida exitosa.

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Bloquear contratos base de estado, fecha, validacion y calendario antes de historias.

**CRITICAL**: Ninguna historia empieza antes de cerrar esta fase.

- [ ] T004 Implementar contrato de persistencia en src/App.jsx usando creator-deadline-lock:v1 | Objetivo concreto: cargar/guardar `settings` y `entriesByDate` con fallback seguro ante JSON invalido | Archivos probables a tocar: src/App.jsx, specs/001-creator-deadline-lock-mvp/contracts/state-and-storage-contract.md | Criterio de terminado: estado inicia con defaults cuando falta/corrompe storage y no rompe UI | Validacion manual minima: inyectar JSON invalido en localStorage y recargar sin crash.
- [ ] T005 [P] Corregir utilidades de fecha en src/utils/date.js para zona local y ventana de dias | Objetivo concreto: garantizar today key y series newest-first deterministicas para historia y racha | Archivos probables a tocar: src/utils/date.js, src/__tests__/date.test.js | Criterio de terminado: helpers cumplen contratos de today y listas por dia calendario local | Validacion manual minima: probar con fechas simuladas y verificar formato YYYY-MM-DD.
- [ ] T006 [P] Endurecer validacion de envio en src/utils/shorts.js segun hosts/rutas permitidos | Objetivo concreto: aceptar solo URLs Shorts validas, canal no vacio y fecha igual a hoy local | Archivos probables a tocar: src/utils/shorts.js, src/__tests__/shorts.test.js | Criterio de terminado: dominios no YouTube, ID vacio, canal vacio y fecha incorrecta fallan con error claro | Validacion manual minima: ejecutar casos invalidos y confirmar que no cambia estado a Completed.
- [ ] T007 [P] Corregir generador de penalizacion en src/utils/calendar.js con cutoff configurable | Objetivo concreto: crear link `action=TEMPLATE` para dia siguiente local, inicio en cutoff y duracion penaltyMinutes | Archivos probables a tocar: src/utils/calendar.js, src/__tests__/calendar.test.js | Criterio de terminado: URL contiene parametros esperados y ventana de tiempo correcta | Validacion manual minima: abrir URL generada y validar datos prellenados.
- [ ] T008 Consolidar pruebas de contratos utilitarios en src/__tests__/date.test.js y src/__tests__/shorts.test.js y src/__tests__/calendar.test.js | Objetivo concreto: cubrir reglas de mayor riesgo antes de tocar UI | Archivos probables a tocar: src/__tests__/date.test.js, src/__tests__/shorts.test.js, src/__tests__/calendar.test.js | Criterio de terminado: tests de contratos pasan y detectan regresiones de cutoff/URL/calendario | Validacion manual minima: correr `npm run test` y revisar que fallen al introducir una regresion controlada.

**Checkpoint**: Contratos base cerrados; historias habilitadas.

---

## Phase 3: User Story 1 - Log Today and Lock Completion (Priority: P1) 🎯 MVP

**Goal**: Registrar un Short valido hoy y bloquear estado Completed inmediato con persistencia.

**Independent Test**: Submit valido -> Completed instantaneo -> reload -> sigue Completed; resubmit del mismo dia sobreescribe datos sin contar doble.

- [ ] T009 [P] [US1] Escribir pruebas de flujo de envio en src/__tests__/App.us1.test.js y src/__tests__/SubmitShortForm.test.jsx | Objetivo concreto: fijar comportamiento de exito y rechazos de formulario antes de ajustes de UI/estado | Archivos probables a tocar: src/__tests__/App.us1.test.js, src/__tests__/SubmitShortForm.test.jsx | Criterio de terminado: cubre AC US1-1/US1-3 y FR-004/005/006/007/009 | Validacion manual minima: correr tests US1 y confirmar verde.
- [ ] T010 [US1] Ajustar orquestacion de registro diario en src/App.jsx | Objetivo concreto: registrar entrada valida por `todayKey`, sobreescribir mismo dia y recomputar estado inmediatamente | Archivos probables a tocar: src/App.jsx | Criterio de terminado: un dia cuenta una sola vez y se muestra ultimo registro valido | Validacion manual minima: enviar 2 veces en el mismo dia y verificar que no aumenta racha indebidamente.
- [ ] T011 [P] [US1] Ajustar formulario controlado y mensajes de error en src/components/SubmitShortForm.jsx | Objetivo concreto: feedback claro por campo sin cambiar estado cuando la entrada es invalida | Archivos probables a tocar: src/components/SubmitShortForm.jsx | Criterio de terminado: errores visibles y submit invalido bloqueado por reglas de negocio | Validacion manual minima: probar URL invalida, canal vacio y fecha distinta de hoy.
- [ ] T012 [US1] Consolidar persistencia visible de datos en src/App.jsx y src/components/DailyStatusCard.jsx | Objetivo concreto: mantener settings + registro tras refresh y mantener estado Completed si aplica | Archivos probables a tocar: src/App.jsx, src/components/DailyStatusCard.jsx | Criterio de terminado: al recargar se restauran valores y estado segun storage | Validacion manual minima: recargar pagina y verificar datos/estado restaurados.

**Checkpoint**: US1 implementada y demostrable de forma independiente.

---

## Phase 4: User Story 2 - Detect Missed Day at Cutoff and Trigger Penalty Action (Priority: P1)

**Goal**: Aplicar transicion estricta Pending->Missed en cutoff y exponer accion de penalizacion inmediata.

**Independent Test**: Sin registro hoy: antes de cutoff = Pending; en/tras cutoff = Missed; CTA abre calendario prellenado correcto.

- [ ] T013 [P] [US2] Crear pruebas de frontera de cutoff en src/__tests__/App.us2.test.js | Objetivo concreto: asegurar regla exacta `now < cutoff => pending` y `now >= cutoff => missed` | Archivos probables a tocar: src/__tests__/App.us2.test.js | Criterio de terminado: cubre antes, exactamente en cutoff y despues de cutoff (sin registro) | Validacion manual minima: ejecutar test y comprobar asercion en igualdad exacta.
- [ ] T014 [US2] Implementar calculo estricto de estado diario en src/App.jsx | Objetivo concreto: usar instante local de cutoff `HH:00:00.000` y prioridad de Completed sobre Pending/Missed | Archivos probables a tocar: src/App.jsx, src/utils/date.js | Criterio de terminado: estado coincide con FR-008 en todos los bordes horarios | Validacion manual minima: mover cutoff en UI y verificar cambio de estado en vivo.
- [ ] T015 [US2] Conectar CTA de penalizacion solo para estado Missed en src/components/DailyStatusCard.jsx | Objetivo concreto: mostrar boton solo cuando corresponde y usar link generado por utilidad | Archivos probables a tocar: src/components/DailyStatusCard.jsx, src/utils/calendar.js | Criterio de terminado: Pending/Completed no muestran CTA; Missed lo muestra con URL valida | Validacion manual minima: forzar estado Missed y abrir CTA.
- [ ] T016 [P] [US2] Cubrir contrato de calendario en src/__tests__/calendar.test.js y smoke E2E en tests/e2e/mvp-smoke.spec.js | Objetivo concreto: validar fecha siguiente local, hora cutoff y duracion de penalizacion en salida final | Archivos probables a tocar: src/__tests__/calendar.test.js, tests/e2e/mvp-smoke.spec.js | Criterio de terminado: pruebas detectan desalineacion de fechas/duracion y pasan en camino feliz | Validacion manual minima: inspeccionar parametros `action`, `dates`, `text`, `details` del link.

**Checkpoint**: US2 implementada y demostrable de forma independiente.

---

## Phase 5: User Story 3 - Review 7-Day History and Current Streak (Priority: P2)

**Goal**: Mostrar 7 dias (newest-first) y racha que solo cuenta consecutivos terminando hoy.

**Independent Test**: Con dataset de dias mezclados, historia conserva 7 filas correctas y la racha se rompe en cualquier no-Completed.

- [ ] T017 [P] [US3] Crear pruebas de historia y racha en src/__tests__/App.us3.test.js y src/__tests__/SevenDayHistory.test.jsx | Objetivo concreto: fijar FR-011/FR-012 antes de ajustes de presentacion | Archivos probables a tocar: src/__tests__/App.us3.test.js, src/__tests__/SevenDayHistory.test.jsx | Criterio de terminado: pruebas cubren 7 filas exactas, orden newest-first y ruptura de racha por Missed/no-entry | Validacion manual minima: correr suite US3 con dataset semilla.
- [ ] T018 [US3] Implementar derivados de historia y racha en src/App.jsx | Objetivo concreto: calcular estado por dia (Completed/Pending/Missed) y racha terminando en hoy sin persistir derivados | Archivos probables a tocar: src/App.jsx, src/utils/date.js | Criterio de terminado: historia y racha reflejan reglas de negocio y edge cases de la spec | Validacion manual minima: crear un hueco en dias y verificar reset de racha.
- [ ] T019 [US3] Ajustar render de 7 dias en src/components/SevenDayHistory.jsx | Objetivo concreto: mostrar un resultado por dia con estado legible y enlace cuando exista entry | Archivos probables a tocar: src/components/SevenDayHistory.jsx | Criterio de terminado: UI muestra exactamente 7 filas en orden correcto y estados coherentes | Validacion manual minima: inspeccionar visualmente filas con combinacion de Completed/Pending/Missed.

**Checkpoint**: US3 implementada y demostrable de forma independiente.

---

## Phase 6: Polish & Cross-Cutting (MVP Only)

**Purpose**: Cerrar QA, trazabilidad y demo sin agregar superficie funcional nueva.

- [ ] T020 Ejecutar cierre QA con trazabilidad FR/SC en specs/001-creator-deadline-lock-mvp/quickstart.md y docs/qa-checklist.md | Objetivo concreto: validar escenarios felices y de error contra checklist oficial | Archivos probables a tocar: specs/001-creator-deadline-lock-mvp/quickstart.md, docs/qa-checklist.md | Criterio de terminado: checklist completo con resultado por item y evidencia minima de ejecucion | Validacion manual minima: corrida completa desde navegador limpio.
- [ ] T021 [P] Ejecutar quality gate final y documentar resultado en docs/demo-script-90s.md | Objetivo concreto: confirmar lint/build/tests y dejar demo reproducible en 90s | Archivos probables a tocar: docs/demo-script-90s.md, package.json | Criterio de terminado: `npm run lint`, `npm run build`, `npm run test` y smoke E2E pasan; guion de demo actualizado | Validacion manual minima: ensayo de demo de principio a fin una vez sin fallos.

---

## Dependencies & Execution Order

### Phase Dependencies

- Phase 1 -> Phase 2 -> Phase 3 (US1) -> Phase 4 (US2) -> Phase 5 (US3) -> Phase 6.
- US2 depende de contratos base + flujo de registro de US1.
- US3 depende de estado diario estabilizado por US1+US2.

### Critical Path

- T001 -> T002 -> T004 -> T008 -> T010 -> T012 -> T014 -> T015 -> T018 -> T019 -> T020 -> T021.

### Task-Level Dependencies (Real)

- T004 bloquea T010, T012, T014 y T018.
- T005/T006/T007 alimentan T008 y despues todas las historias.
- T010 precede T012 (persistencia visible depende del flujo de registro).
- T014 precede T015 (CTA depende de estado Missed correcto).
- T018 precede T019 (render depende de derivados correctos).
- T020 depende de T001-T019.

## Parallel Opportunities

- Foundation: T005, T006 y T007 en paralelo tras T004.
- US1: T009 y T011 en paralelo; luego T010 y T012 secuenciales.
- US2: T013 y T016 en paralelo; luego T014 y T015 secuenciales.
- US3: T017 en paralelo con estabilizacion final de US2; T019 despues de T018.
- Cierre: T021 en paralelo con ultima pasada documental de T020.

## Parallel Execution Examples By Story

### US1

- Paralelo A: T009 en src/__tests__/App.us1.test.js y src/__tests__/SubmitShortForm.test.jsx
- Paralelo B: T011 en src/components/SubmitShortForm.jsx
- Secuencial: T010 -> T012

### US2

- Paralelo A: T013 en src/__tests__/App.us2.test.js
- Paralelo B: T016 en src/__tests__/calendar.test.js y tests/e2e/mvp-smoke.spec.js
- Secuencial: T014 -> T015

### US3

- Paralelo A: T017 en src/__tests__/App.us3.test.js y src/__tests__/SevenDayHistory.test.jsx
- Secuencial: T018 -> T019

## Coverage Matrix (Requirements, Acceptance, Errors)

- FR-001/FR-014 (sin backend/OAuth/API/multiusuario): T001, T020, T021 con scope guard explicito.
- FR-002/FR-003 (settings cutoff/penalty): T004, T014, T015.
- FR-004/FR-009/FR-013 (registro, actualizacion inmediata, persistencia): T009, T010, T012.
- FR-005/FR-006/FR-007 (validaciones URL/canal/fecha): T006, T008, T011.
- FR-008/FR-010 (cutoff estricto y penalizacion): T013, T014, T015, T016.
- FR-011/FR-012 (racha + historia 7 dias): T017, T018, T019.
- SC-001..SC-005: T020 y T021.
- Escenarios de error obligatorios (URL invalida, canal vacio, fecha incorrecta, storage corrupto, frontera de cutoff): T004, T006, T008, T011, T013, T016, T020.

## Implementation Strategy (MVP First)

1. Cerrar Phase 1 y Phase 2 en <=2h para reducir incertidumbre tecnica.
2. Entregar US1 completa (Phase 3) como MVP demostrable principal.
3. Completar US2 para mecanismo de presion (cutoff + penalizacion).
4. Completar US3 para visibilidad (racha + 7 dias).
5. Ejecutar cierre de QA y demo sin agregar nuevas features.

## Notes

- Todas las tareas mantienen formato checklist con ID secuencial, [P] cuando aplica y [USx] en fases de historia.
- Cada tarea incluye objetivo concreto, archivos probables, criterio de terminado y validacion manual minima.
- Se evita sobre-ingenieria: cobertura automatizada minima de alto riesgo + QA manual guiada por checklist.

## Phase 7: Convergence

- [ ] T022 Enforce valid-record gating in status engine (Completed only when today's entry remains valid after hydration) per FR-008, US1/AC1 (partial) | Dep: none
- [ ] T023 Remove or hard-disable the non-requested clear-today action from MVP flow to preserve strict lock behavior in demos per Scope Guard, FR-014 (unrequested) | Dep: T022
- [ ] T024 Execute and document strict cutoff-boundary verification matrix (before/equal/after cutoff with no entry) in quickstart evidence to close acceptance gap per SC-002, US2/AC1-AC2 (missing) | Dep: T022
- [ ] T025 Execute and document SC closure run for SC-001..SC-005 with pass/fail evidence and demo notes per SC-001, SC-003, SC-004, SC-005 (missing) | Dep: T023,T024