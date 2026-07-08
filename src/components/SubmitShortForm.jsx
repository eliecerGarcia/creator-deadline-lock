import { useEffect, useState } from 'react'

export function SubmitShortForm({ defaultDate, defaultChannelName, onSubmit }) {
  const [shortUrl, setShortUrl] = useState('')
  const [channelName, setChannelName] = useState(defaultChannelName || '')
  const [publishedDate, setPublishedDate] = useState(defaultDate)

  useEffect(() => {
    setPublishedDate(defaultDate)
  }, [defaultDate])

  useEffect(() => {
    setChannelName(defaultChannelName || '')
  }, [defaultChannelName])

  function handleSubmit(event) {
    event.preventDefault()
    onSubmit({
      shortUrl,
      channelName,
      publishedDate,
    })
  }

  return (
    <article className="card">
      <h2>Registrar Short de hoy</h2>
      <p className="muted">
        La validacion revisa URL de YouTube, nombre de canal y fecha igual al dia actual.
      </p>

      <form className="form" onSubmit={handleSubmit}>
        <label>
          URL del Short
          <input
            type="url"
            placeholder="https://www.youtube.com/shorts/..."
            value={shortUrl}
            onChange={(event) => setShortUrl(event.target.value)}
            required
          />
        </label>

        <label>
          Nombre del canal (texto)
          <input
            type="text"
            placeholder="Mi Canal"
            value={channelName}
            onChange={(event) => setChannelName(event.target.value)}
            required
          />
        </label>

        <label>
          Fecha de publicacion
          <input
            type="date"
            value={publishedDate}
            onChange={(event) => setPublishedDate(event.target.value)}
            required
          />
        </label>

        <button type="submit" className="button primary">
          Guardar cumplimiento de hoy
        </button>
      </form>
    </article>
  )
}
