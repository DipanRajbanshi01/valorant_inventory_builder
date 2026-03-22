const PREFIX = '#showcase='

export function parseShowcaseHash() {
  if (typeof window === 'undefined') return []
  const h = window.location.hash
  if (!h.startsWith(PREFIX)) return []
  try {
    return decodeURIComponent(h.slice(PREFIX.length))
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
  } catch {
    return []
  }
}

export function buildShowcaseUrl(ids) {
  if (typeof window === 'undefined') return ''
  const base = `${window.location.origin}${window.location.pathname}`
  if (!ids.length) return base
  return `${base}${PREFIX}${encodeURIComponent(ids.join(','))}`
}
