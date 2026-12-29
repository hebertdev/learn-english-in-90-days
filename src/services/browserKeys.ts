import { models } from './models.ts'

export const providers = ['gemini', 'openrouter', 'openai'] as const
export type Provider = (typeof providers)[number]
export const legacyKeyNames = providers.map((provider) => `${provider}ApiKey`)
export const names = { gemini: 'Gemini', openrouter: 'OpenRouter', openai: 'OpenAI' }
const storageKey = (provider: Provider) => `devenglish.api.${provider}`

export function browserKey(provider: Provider) {
  try {
    return localStorage.getItem(storageKey(provider)) || ''
  } catch {
    return ''
  }
}

export function saveKey(provider: Provider, value: string) {
  if (value && !/^[\x21-\x7e]{12,512}$/.test(value))
    throw Error('Revisa la clave: debe estar completa y sin espacios.')
  try {
    if (value) localStorage.setItem(storageKey(provider), value)
    else localStorage.removeItem(storageKey(provider))
  } catch {
    throw Error('El navegador bloqueó el almacenamiento local.')
  }
  window.dispatchEvent(new Event('devenglish-keys'))
}

export function subscribeKeys(refresh: () => void) {
  window.addEventListener('storage', refresh)
  window.addEventListener('devenglish-keys', refresh)
  return () => {
    window.removeEventListener('storage', refresh)
    window.removeEventListener('devenglish-keys', refresh)
  }
}
export const keyPresence = () => providers.filter((p) => browserKey(p)).join(',')
export const availableModels = (presence = keyPresence()) =>
  models.filter((m) => presence.split(',').includes(m.provider)).map((m) => m.id)
