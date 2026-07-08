function isYoutubeHost(hostname) {
  const normalized = hostname.toLowerCase()
  return (
    normalized === 'youtube.com' ||
    normalized === 'www.youtube.com' ||
    normalized === 'm.youtube.com' ||
    normalized === 'youtu.be'
  )
}

function isShortLikePath(urlObject) {
  if (urlObject.hostname.toLowerCase() === 'youtu.be') {
    return urlObject.pathname.split('/').filter(Boolean).length === 1
  }

  const pathSegments = urlObject.pathname.split('/').filter(Boolean)
  return pathSegments[0] === 'shorts' && Boolean(pathSegments[1])
}

export function validateShortSubmission({
  shortUrl,
  channelName,
  publishedDate,
  expectedDate,
}) {
  if (!shortUrl || !channelName || !publishedDate) {
    return {
      ok: false,
      error: 'Completa URL, canal y fecha.',
    }
  }

  if (!channelName.trim()) {
    return {
      ok: false,
      error: 'El nombre del canal no puede estar vacio.',
    }
  }

  let parsedUrl
  try {
    parsedUrl = new URL(shortUrl)
  } catch {
    return {
      ok: false,
      error: 'La URL no es valida.',
    }
  }

  if (!isYoutubeHost(parsedUrl.hostname)) {
    return {
      ok: false,
      error: 'La URL debe ser de YouTube.',
    }
  }

  if (parsedUrl.protocol !== 'https:') {
    return {
      ok: false,
      error: 'La URL debe usar HTTPS.',
    }
  }

  if (!isShortLikePath(parsedUrl)) {
    return {
      ok: false,
      error: 'La URL debe apuntar a un Short (ruta /shorts/... o youtu.be).',
    }
  }

  if (publishedDate !== expectedDate) {
    return {
      ok: false,
      error: 'La fecha de publicacion debe ser hoy para contar cumplimiento.',
    }
  }

  return { ok: true }
}
