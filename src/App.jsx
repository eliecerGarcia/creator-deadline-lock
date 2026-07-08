import { useEffect, useMemo, useState } from 'react'
import './App.css'
import { DailyStatusCard } from './components/DailyStatusCard'
import { SevenDayHistory } from './components/SevenDayHistory'
import { SubmitShortForm } from './components/SubmitShortForm'
import { buildPenaltyCalendarLink } from './utils/calendar'
import { getCutoffInstant, getLastNDays, getTodayKey } from './utils/date'
import { validateShortSubmission } from './utils/shorts'

const STORAGE_KEY = 'creator-deadline-lock:v1'

const defaultState = {
  settings: {
    cutoffHour: 20,
    penaltyMinutes: 60,
    channelName: '',
  },
  entriesByDate: {},
}

function sanitizeSettings(settings = {}) {
  const cutoffHourCandidate = Number(settings.cutoffHour)
  const penaltyMinutesCandidate = Number(settings.penaltyMinutes)
  const cutoffHour = Number.isInteger(cutoffHourCandidate)
    ? Math.max(0, Math.min(23, cutoffHourCandidate))
    : defaultState.settings.cutoffHour
  const penaltyMinutes = Number.isInteger(penaltyMinutesCandidate)
    ? Math.max(1, penaltyMinutesCandidate)
    : defaultState.settings.penaltyMinutes

  return {
    cutoffHour,
    penaltyMinutes,
    channelName:
      typeof settings.channelName === 'string' ? settings.channelName : defaultState.settings.channelName,
  }
}

function getDayStatus({ dayKey, todayKey, entriesByDate, cutoffHour, now }) {
  if (entriesByDate[dayKey]) {
    return 'completed'
  }

  if (dayKey !== todayKey) {
    return dayKey < todayKey ? 'missed' : 'pending'
  }

  const cutoffInstant = getCutoffInstant(todayKey, cutoffHour)
  return now >= cutoffInstant ? 'missed' : 'pending'
}

function App() {
  const [state, setState] = useState(defaultState)
  const [isHydrated, setIsHydrated] = useState(false)
  const [nowMs, setNowMs] = useState(Date.now())
  const [message, setMessage] = useState('')
  const [messageType, setMessageType] = useState('info')

  useEffect(() => {
    const timer = setInterval(() => {
      setNowMs(Date.now())
    }, 30_000)

    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      if (!raw) {
        return
      }

      const parsed = JSON.parse(raw)
      setState({
        ...defaultState,
        ...parsed,
        settings: sanitizeSettings(parsed.settings || {}),
        entriesByDate:
          parsed.entriesByDate && typeof parsed.entriesByDate === 'object' ? parsed.entriesByDate : {},
      })
    } catch {
      setMessage('No se pudo cargar el estado local. Iniciaremos limpio.')
      setMessageType('error')
    } finally {
      setIsHydrated(true)
    }
  }, [])

  useEffect(() => {
    if (!isHydrated) {
      return
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  }, [isHydrated, state])

  const now = useMemo(() => new Date(nowMs), [nowMs])
  const todayKey = useMemo(() => getTodayKey(now), [now])
  const todayEntry = state.entriesByDate[todayKey]

  const dayStatus = useMemo(() => {
    return getDayStatus({
      dayKey: todayKey,
      todayKey,
      entriesByDate: state.entriesByDate,
      cutoffHour: state.settings.cutoffHour,
      now,
    })
  }, [now, state.entriesByDate, state.settings.cutoffHour, todayKey])

  const streak = useMemo(() => {
    const days = getLastNDays(365, now)
    let currentStreak = 0
    for (const day of days) {
      const status = getDayStatus({
        dayKey: day,
        todayKey,
        entriesByDate: state.entriesByDate,
        cutoffHour: state.settings.cutoffHour,
        now,
      })
      if (status === 'completed') {
        currentStreak += 1
      } else {
        break
      }
    }
    return currentStreak
  }, [now, state.entriesByDate, state.settings.cutoffHour, todayKey])

  const sevenDayRows = useMemo(() => {
    return getLastNDays(7, now).map((day) => {
      const status = getDayStatus({
        dayKey: day,
        todayKey,
        entriesByDate: state.entriesByDate,
        cutoffHour: state.settings.cutoffHour,
        now,
      })
      return {
        day,
        status,
        entry: state.entriesByDate[day] || null,
      }
    })
  }, [now, state.entriesByDate, state.settings.cutoffHour, todayKey])

  const penaltyLink = useMemo(() => {
    return buildPenaltyCalendarLink({
      penaltyMinutes: state.settings.penaltyMinutes,
      cutoffHour: state.settings.cutoffHour,
      reasonDate: todayKey,
      now,
    })
  }, [now, state.settings.cutoffHour, state.settings.penaltyMinutes, todayKey])

  function updateSettings(nextSettings) {
    setState((prev) => ({
      ...prev,
      settings: sanitizeSettings({
        ...prev.settings,
        ...nextSettings,
      }),
    }))
  }

  function registerTodayShort(formData) {
    const result = validateShortSubmission({
      shortUrl: formData.shortUrl,
      channelName: formData.channelName,
      publishedDate: formData.publishedDate,
      expectedDate: todayKey,
    })

    if (!result.ok) {
      setMessage(result.error)
      setMessageType('error')
      return
    }

    setState((prev) => ({
      ...prev,
      settings: {
        ...sanitizeSettings(prev.settings),
        channelName: formData.channelName,
      },
      entriesByDate: {
        ...prev.entriesByDate,
        [todayKey]: {
          shortUrl: formData.shortUrl,
          channelName: formData.channelName,
          publishedDate: formData.publishedDate,
          savedAt: new Date().toISOString(),
        },
      },
    }))

    setMessage('Short registrado para hoy. Estado: Completed.')
    setMessageType('success')
  }

  function clearToday() {
    setState((prev) => {
      const nextEntries = { ...prev.entriesByDate }
      delete nextEntries[todayKey]
      return {
        ...prev,
        entriesByDate: nextEntries,
      }
    })
    setMessage('Registro de hoy eliminado.')
    setMessageType('info')
  }

  return (
    <main className="app-shell">
      <header className="hero">
        <p className="kicker">Creator Deadline Lock</p>
        <h1>Publica tu Short diario o programa penalizacion automatica</h1>
        <p className="subtitle">
          Ruta 1: validacion manual asistida, cero OAuth, Google Calendar por enlace
          prellenado.
        </p>
      </header>

      <section className="grid">
        <DailyStatusCard
          todayKey={todayKey}
          dayStatus={dayStatus}
          streak={streak}
          cutoffHour={state.settings.cutoffHour}
          penaltyMinutes={state.settings.penaltyMinutes}
          onChangeSettings={updateSettings}
          hasEntry={Boolean(todayEntry)}
          onClearToday={clearToday}
          penaltyLink={penaltyLink}
        />

        <SubmitShortForm
          defaultDate={todayKey}
          defaultChannelName={state.settings.channelName}
          onSubmit={registerTodayShort}
        />
      </section>

      {message ? <p className={`message ${messageType}`}>{message}</p> : null}

      <SevenDayHistory rows={sevenDayRows} />
    </main>
  )
}

export default App
