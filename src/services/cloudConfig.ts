const URL_KEY = 'devenglish.cloud.url'
const SECRET_KEY = 'devenglish.cloud.secret'
const EVENT = 'devenglish-cloud-config'
const SCRIPT_URL_RE = /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/
const PAIRING_PREFIX = '#sync='

export function readCloudConfig() {
  try {
    return {
      url: localStorage.getItem(URL_KEY) || '',
      secret: localStorage.getItem(SECRET_KEY) || '',
    }
  } catch {
    return { url: '', secret: '' }
  }
}

export function isCloudConfigured() {
  const { url, secret } = readCloudConfig()
  return SCRIPT_URL_RE.test(url) && secret.length >= 32
}

export function generateSyncSecret() {
  const bytes = new Uint8Array(32)
  crypto.getRandomValues(bytes)
  return Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('')
}

export function validateCloudConfig(rawUrl: string, rawSecret: string) {
  const url = rawUrl.trim()
  const secret = rawSecret.trim()
  if (!SCRIPT_URL_RE.test(url))
    throw Error('La URL debe ser la implementación web de Apps Script terminada en /exec.')
  if (secret.length < 32) throw Error('El secreto SYNC_SECRET debe tener al menos 32 caracteres.')
  return { url, secret }
}

export function saveCloudConfig(rawUrl: string, rawSecret: string) {
  const old = readCloudConfig()
  if (!rawUrl.trim() && !rawSecret.trim()) {
    try {
      localStorage.removeItem('autoSync')
      localStorage.removeItem('devenglish-cloud')
      localStorage.removeItem(URL_KEY)
      localStorage.removeItem(SECRET_KEY)
    } catch {
      throw Error('El navegador bloqueó el almacenamiento local.')
    }
    window.dispatchEvent(new Event(EVENT))
    return
  }
  const { url, secret } = validateCloudConfig(rawUrl, rawSecret)
  try {
    if (old.url !== url || old.secret !== secret) {
      localStorage.removeItem('autoSync')
      localStorage.removeItem('devenglish-cloud')
      localStorage.removeItem(SECRET_KEY)
    }
    localStorage.setItem(URL_KEY, url)
    localStorage.setItem(SECRET_KEY, secret)
  } catch {
    throw Error('El navegador bloqueó el almacenamiento local.')
  }
  window.dispatchEvent(new Event(EVENT))
}

function toBase64Url(text: string) {
  const bytes = new TextEncoder().encode(text)
  let binary = ''
  for (const b of bytes) binary += String.fromCharCode(b)
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

function fromBase64Url(encoded: string) {
  const padded = encoded.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((encoded.length + 3) % 4)
  const binary = atob(padded)
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0))
  return new TextDecoder().decode(bytes)
}

export function buildPairingUrl(origin = window.location.origin) {
  if (!isCloudConfigured()) return ''
  const { url, secret } = readCloudConfig()
  return `${origin.replace(/\/$/, '')}/${PAIRING_PREFIX}${toBase64Url(JSON.stringify({ u: url, s: secret }))}`
}

export function parsePairingHash(hash: string): { url: string; secret: string } | null {
  if (!hash.startsWith(PAIRING_PREFIX)) return null
  try {
    const parsed = JSON.parse(fromBase64Url(hash.slice(PAIRING_PREFIX.length))) as {
      u?: unknown
      s?: unknown
    }
    if (
      typeof parsed?.u === 'string' &&
      typeof parsed?.s === 'string' &&
      SCRIPT_URL_RE.test(parsed.u.trim()) &&
      parsed.s.trim().length >= 32
    ) {
      return { url: parsed.u.trim(), secret: parsed.s.trim() }
    }
    return null
  } catch {
    return null
  }
}

export function consumePairingHash() {
  if (typeof window === 'undefined') return false
  const hash = window.location.hash
  if (!hash.startsWith(PAIRING_PREFIX)) return false
  window.history.replaceState(null, '', window.location.pathname + window.location.search)
  const parsed = parsePairingHash(hash)
  if (!parsed) {
    window.alert('Enlace incompleto. Genera otro QR en tu dispositivo de origen.')
    return false
  }
  if (
    !window.confirm(
      `¿Creaste este enlace en tu propio dispositivo? Al vincularlo, este script podrá recibir tu progreso y grabaciones y reemplazar tu conexión actual. Cancela si no reconoces la dirección:\n${parsed.url}`,
    )
  )
    return false
  try {
    saveCloudConfig(parsed.url, parsed.secret)
    return true
  } catch {
    window.alert('No se pudo guardar la conexión. Permite el almacenamiento local.')
    return false
  }
}

export function subscribeCloudConfig(refresh: () => void) {
  const changed = (e: StorageEvent) => {
    if (!e.key || [URL_KEY, SECRET_KEY, 'autoSync'].includes(e.key)) refresh()
  }
  window.addEventListener('storage', changed)
  window.addEventListener(EVENT, refresh)
  return () => {
    window.removeEventListener('storage', changed)
    window.removeEventListener(EVENT, refresh)
  }
}
