function statusPill(status) {
  if (status === 'completed') {
    return {
      tone: 'good',
      label: 'Completed',
    }
  }

  if (status === 'pending') {
    return {
      tone: 'warn',
      label: 'Pending',
    }
  }

  return {
    tone: 'bad',
    label: 'Missed',
  }
}

export function SevenDayHistory({ rows }) {
  return (
    <section className="card history">
      <h2>Ultimos 7 dias</h2>
      <div className="history-list">
        {rows.map((row) => {
          const pill = statusPill(row.status)
          return (
            <article key={row.day} className="history-item">
              <div>
                <p className="day-label">{row.day}</p>
                <p className={`pill ${pill.tone}`}>{pill.label}</p>
              </div>
              {row.entry ? (
                <a href={row.entry.shortUrl} target="_blank" rel="noreferrer">
                  Ver URL registrada
                </a>
              ) : (
                <span className="muted">-</span>
              )}
            </article>
          )
        })}
      </div>
    </section>
  )
}
