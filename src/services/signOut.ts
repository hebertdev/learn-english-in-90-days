import { db } from '../db/database'
import { legacyKeyNames, providers, saveKey } from './browserKeys'
import { saveCloudConfig } from './cloudConfig'

const logoutEvent = 'devenglish.signOut'

function restartPlan() {
  db.close()
  sessionStorage.removeItem('cloudRestored')
  for (const key of Object.keys(sessionStorage)) {
    if (key.startsWith('devenglish.writtenDraft.')) sessionStorage.removeItem(key)
  }
  location.replace('/')
}

export function onOtherTabSignOut(close: () => void) {
  const handle = (event: StorageEvent) => {
    if (event.key !== logoutEvent || !event.newValue) return
    if (event.newValue === 'reset') restartPlan()
    else close()
  }
  window.addEventListener('storage', handle)
  return () => window.removeEventListener('storage', handle)
}

export async function signOut(reset: boolean) {
  const clearCredentials = async () => {
    saveCloudConfig('', '')
    for (const provider of providers) saveKey(provider, '')
    localStorage.removeItem('devenglish.openaiBackup')
    sessionStorage.removeItem('cloudRestored')
    if (reset) {
      localStorage.removeItem('tinkuTheme')
      await db.transaction('rw', db.tables, () => Promise.all(db.tables.map((table) => table.clear())))
    } else await db.appSettings.bulkDelete(legacyKeyNames)
    // Close forms and QR codes that may still hold a secret in another tab.
    localStorage.setItem(logoutEvent, reset ? 'reset' : '1')
    localStorage.removeItem(logoutEvent)
    if (reset) restartPlan()
  }
  if (navigator.locks) await navigator.locks.request('devenglish:sync', clearCredentials)
  else await clearCredentials()
}
