# Creator Deadline Lock

MVP para la Ruta 1: validacion manual asistida para cumplimiento diario de Shorts.

## Alcance MVP

1. Registro diario de Short pegando URL.
2. Validacion de URL de YouTube + canal (texto) + fecha igual a hoy.
3. Estado diario: Cumplido, Pendiente o Incumplido.
4. Penalizacion automatica por enlace prellenado de Google Calendar (sin OAuth).
5. Historial de 7 dias y racha actual.

## Stack

- React + Vite
- Estado local con localStorage
- Oxlint para lint

## Comandos

```bash
npm install
npm run dev
npm run lint
npm run build
```

## Estructura base

```text
src/
	components/
		DailyStatusCard.jsx
		SubmitShortForm.jsx
		SevenDayHistory.jsx
	utils/
		date.js
		shorts.js
		calendar.js
	App.jsx
	App.css
	index.css
docs/
	README.md
	product-brief.md
	prd-mvp.md
	architecture-overview.md
	implementation-plan-4-6h.md
	task-breakdown.md
	qa-checklist.md
	copilot-prompt-mvp.md
	demo-script-90s.md
	mvp-spec.md
	functional-requirements.md
	ui-guidelines.md
	testing-guidelines.md
	coding-guidelines.md
```

## Documentacion para empezar el MVP

1. Punto de entrada: [docs/README.md](docs/README.md)
2. Alcance de producto: [docs/product-brief.md](docs/product-brief.md)
3. Requisitos y aceptacion: [docs/prd-mvp.md](docs/prd-mvp.md)
4. Arquitectura y flujo: [docs/architecture-overview.md](docs/architecture-overview.md)
5. Plan corto de ejecucion: [docs/implementation-plan-4-6h.md](docs/implementation-plan-4-6h.md)
6. Checklist de QA: [docs/qa-checklist.md](docs/qa-checklist.md)
7. Guion de demo: [docs/demo-script-90s.md](docs/demo-script-90s.md)

## Nota de entorno npm

Si tienes problema de permisos de cache npm (EACCES), ejecuta con cache local:

```bash
npm_config_cache=$PWD/.npm-local-cache npm install
```
# creator-deadline-lock
# creator-deadline-lock
