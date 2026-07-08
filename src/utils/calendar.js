export function buildPenaltyCalendarLink({
  penaltyMinutes,
  reasonDate,
  cutoffHour,
  now = new Date(),
}) {
  const durationMinutes = Number.isFinite(penaltyMinutes)
    ? Math.max(1, Math.trunc(penaltyMinutes))
    : 60
  const startHour = Number.isFinite(cutoffHour) ? Math.max(0, Math.min(23, Math.trunc(cutoffHour))) : 20

  const start = new Date(now)
  start.setDate(start.getDate() + 1)
  start.setHours(startHour, 0, 0, 0)

  const end = new Date(start)
  end.setMinutes(end.getMinutes() + durationMinutes)

  const datesParam = `${formatForGoogle(start)}/${formatForGoogle(end)}`
  const text = `Penalty block: Missed short deadline (${reasonDate})`
  const details =
    `Bloque por incumplimiento del dia ${reasonDate}. Motivo: no hubo registro valido antes del cutoff.`

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text,
    details,
    dates: datesParam,
  })

  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

function formatForGoogle(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  const hours = String(date.getHours()).padStart(2, '0')
  const minutes = String(date.getMinutes()).padStart(2, '0')
  const seconds = String(date.getSeconds()).padStart(2, '0')

  return `${year}${month}${day}T${hours}${minutes}${seconds}`
}
