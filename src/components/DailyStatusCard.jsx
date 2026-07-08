function statusConfig(dayStatus) {
  if (dayStatus === 'completed') {
    return {
      label: 'Completed',
      tone: 'good',
      description: 'Ya registraste el Short de hoy.',
    }
  }
  if (dayStatus === 'missed') {
    return {
      label: 'Missed',
      tone: 'bad',
      description: 'Pasaste la hora de corte. Programa penalizacion para manana.',
    }
  }
  return {
    label: 'Pending',
    tone: 'warn',
    description: 'Aun puedes registrar el Short antes de la hora limite.',
  }
}

export function DailyStatusCard({
  todayKey,
  dayStatus,
  streak,
  cutoffHour,
  penaltyMinutes,
  onChangeSettings,
  hasEntry,
  onClearToday,
  penaltyLink,
}) {
  const status = statusConfig(dayStatus)

  return (
    <article className="card">
      <h2>Estado de hoy</h2>
      <p className="muted">Fecha: {todayKey}</p>

      <p className={`pill ${status.tone}`}>{status.label}</p>
      <p className="muted">{status.description}</p>

      <div className="stats-row">
        <div>
          <p className="stat-value">{streak}</p>
          <p className="muted">Racha actual</p>
        </div>
        <div>
          <p className="stat-value">{cutoffHour}:00</p>
          <p className="muted">Hora de corte</p>
        </div>
      </div>

      <div className="settings-grid">
        <label>
          Hora de corte
          <input
            type="number"
            min="0"
            max="23"
            value={cutoffHour}
            onChange={(event) =>
              onChangeSettings({ cutoffHour: Number(event.target.value) })
            }
          />
        </label>

        <label>
          Penalizacion (min)
          <input
            type="number"
            min="1"
            value={penaltyMinutes}
            onChange={(event) =>
              onChangeSettings({ penaltyMinutes: Number(event.target.value) })
            }
          />
        </label>
      </div>

      <div className="button-row">
        {dayStatus === 'missed' ? (
          <a className="button primary" href={penaltyLink} target="_blank" rel="noreferrer">
            Crear bloque en Google Calendar
          </a>
        ) : null}

        {hasEntry ? (
          <button type="button" className="button ghost" onClick={onClearToday}>
            Limpiar registro de hoy
          </button>
        ) : null}
      </div>
    </article>
  )
}
