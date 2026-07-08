function formatDateKey(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function parseDateKey(dateKey) {
  const [year, month, day] = dateKey.split('-').map(Number)
  return new Date(year, month - 1, day, 0, 0, 0, 0)
}

export function getTodayKey(now = new Date()) {
  return formatDateKey(now)
}

export function getLastNDays(limit, now = new Date()) {
  const result = []

  for (let offset = 0; offset < limit; offset += 1) {
    const date = new Date(now)
    date.setDate(now.getDate() - offset)
    result.push(formatDateKey(date))
  }

  return result
}

export function getCutoffInstant(dateKey, cutoffHour) {
  const date = parseDateKey(dateKey)
  date.setHours(cutoffHour, 0, 0, 0)
  return date
}

export function addDaysToKey(dateKey, amount) {
  const date = parseDateKey(dateKey)
  date.setDate(date.getDate() + amount)
  return formatDateKey(date)
}
