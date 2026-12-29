import { useCallback, useEffect, useRef, useState } from 'react'
import { validateBackup, recordingsSchema, safeKeys } from '../db/backup'
import { readCloudConfig, subscribeCloudConfig } from './cloudConfig'
import Dexie from 'dexie'
import { db, exportProgressBackup, importProgressBackup } from '../db/database'
import type { AudioRecordingRecord, BackupPayload } from '../types/curriculum'
import { api, base64 } from './api'

const chunk = 2700000
export const autoSyncMinutes = 2
type AudioMeta = Omit<AudioRecordingRecord, 'blob'> & { size: number }
type Snapshot = BackupPayload & { recordings: AudioMeta[] }
type Reply = { revision: string; snapshot?: Snapshot; data: string; conflict?: boolean }
const key = 'devenglish-cloud'
const part = (a: AudioMeta, i: number) => `${a.id}-${a.createdAt}-${i}`
function checkConnection(url: string) {
  if (readCloudConfig().url !== url)
    throw Error('Cambió la conexión. Revisa los ajustes antes de sincronizar.')
}
const exchange = async (url: string, payload: { op: string; [key: string]: unknown }) => {
  checkConnection(url)
  const result = await api<Reply>('sync', { payload })
  checkConnection(url)
  if (result.conflict) throw Error('La copia cambió en otro dispositivo. Vuelve a sincronizar.')
  if (
    (payload.op === 'read' || payload.op === 'write') &&
    (typeof result.revision !== 'string' ||
      (payload.op === 'write' && !result.revision) ||
      (payload.op === 'read' && result.revision && result.revision !== payload.revision && !result.snapshot))
  )
    throw Error('Google devolvió una copia incompleta. No se puede continuar.')
  return result
}

async function local() {
  const [backup, audio] = await db.transaction('r', db.tables, () =>
    Promise.all([exportProgressBackup(), db.audioRecordings.toArray()]),
  )
  const recordings = audio.map(({ blob, ...meta }) => ({ ...meta, size: blob.size }))
  const snapshot: Snapshot = { ...backup, recordings }
  const bytes = new TextEncoder().encode(JSON.stringify({ ...snapshot, exportedAt: '' }))
  if (bytes.length > 4000000) throw Error('El progreso supera el límite de copia de 4 MB. Exporta el JSON.')
  const hash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', bytes))).join('-')
  return { audio, snapshot, hash }
}

function readSyncHistory(): { revision?: string; hash?: string; files?: string[] } {
  try {
    const history = JSON.parse(localStorage.getItem(key) || '{}')
    if (
      typeof history?.revision === 'string' &&
      typeof history.hash === 'string' &&
      Array.isArray(history.files)
    )
      return history
  } catch {
    // Without a valid baseline, a populated browser must resolve differences manually.
  }
  return {}
}

type SyncMode = 'auto' | 'local' | 'remote' | 'background' | 'downloadOnly'

function practicing() {
  return location.pathname.startsWith('/day/') || !!document.querySelector('dialog[open]')
}

async function synchronize(prefer: SyncMode, report: (s: string) => void, opening: boolean) {
  if (!navigator.onLine)
    throw Error('Sin conexión. Tu práctica sigue en este navegador. Sincroniza cuando vuelva internet.')
  if (!crypto.subtle) throw Error('Abre la aplicación con HTTPS o localhost para sincronizar.')
  const { url } = readCloudConfig()
  const request = exchange.bind(null, url)
  const last = readSyncHistory()
  const current = await local()
  report('Consultando la copia de Google…')
  const { snapshot, revision } = await request({
    op: 'read',
    revision: prefer === 'remote' ? '' : last.revision,
  })
  const changed = current.hash !== last.hash
  const populated =
    current.audio.length ||
    current.snapshot.dayProgress.length ||
    current.snapshot.flashcardReviews.length ||
    current.snapshot.appSettings.length
  if (prefer === 'remote' && !snapshot) throw Error('Todavía no hay una copia en Google.')
  const automatic = prefer !== 'local' && prefer !== 'remote'
  if (automatic && changed && snapshot && (populated || last.revision))
    throw Error('Hay cambios en ambos dispositivos. Elige qué copia conservar en Ajustes.')
  if (snapshot && prefer !== 'local') {
    if (prefer === 'background' && practicing()) return 'remotePending'
    validateBackup(snapshot)
    if (!recordingsSchema.safeParse(snapshot.recordings).success)
      throw Error('La lista de grabaciones es inválida o contiene duplicados.')
    const restored: AudioRecordingRecord[] = []
    for (const meta of snapshot.recordings) {
      const existing = current.audio.find((a) => a.id === meta.id && a.createdAt === meta.createdAt)
      const pieces = []
      report(`Descargando audio ${restored.length + 1}/${snapshot.recordings.length}`)
      if (!existing)
        for (let i = 0; i * chunk < meta.size; i++) {
          const result = await request({ op: 'download', revision, name: part(meta, i) })
          if (typeof result.data !== 'string')
            throw Error('Google no devolvió el audio. Revisa si sigue en Drive.')
          pieces.push(Uint8Array.from(atob(result.data), (c) => c.charCodeAt(0)))
        }
      const blob = existing?.blob ?? new Blob(pieces, { type: meta.mimeType })
      if (blob.size !== meta.size) throw Error('Descarga de audio incompleta.')
      restored.push({ ...meta, blob })
    }
    report('Comprobando la copia descargada…')
    const latest = await request({ op: 'read', revision })
    if (latest.revision !== revision)
      throw Error('La copia cambió durante la descarga. Vuelve a sincronizar.')
    if (prefer === 'background' && practicing()) return 'remotePending'
    report('Restaurando tu progreso…')
    const hash = await db.transaction('rw', db.tables, async () => {
      if ((await Dexie.waitFor(local())).hash !== current.hash)
        throw Error('Cambios locales durante la descarga. Inténtalo de nuevo.')
      checkConnection(url)
      await Promise.all([
        db.dayProgress.clear(),
        db.flashcardReviews.clear(),
        db.audioRecordings.clear(),
        db.appSettings.bulkDelete(safeKeys),
      ])
      const counts = await importProgressBackup(snapshot)
      if (
        counts.daysImported !== snapshot.dayProgress.length ||
        counts.reviewsImported !== snapshot.flashcardReviews.length ||
        counts.settingsImported !== snapshot.appSettings.length
      )
        throw Error('La copia está incompleta. Se ha conservado tu progreso local.')
      await db.audioRecordings.bulkPut(restored)
      const saved = await Dexie.waitFor(local())
      checkConnection(url)
      return saved.hash
    })
    localStorage.setItem(
      key,
      JSON.stringify({ revision, hash, files: snapshot.recordings.map((a) => part(a, 0)) }),
    )
    if (opening || prefer === 'background') return 'restored'
    sessionStorage.setItem('cloudRestored', 'yes')
    location.reload()
    return 'reloading'
  }
  if (!changed && revision && automatic) return
  if (!revision && last.revision && automatic)
    throw Error('La copia de Google ya no existe. Confirma si deseas subir tus datos.')
  if (prefer === 'downloadOnly') return 'localPending'
  validateBackup(current.snapshot)
  if (!recordingsSchema.safeParse(current.snapshot.recordings).success)
    throw Error('Revisa las grabaciones. Cada audio debe ocupar entre 1 byte y 100 MB.')
  for (const [index, meta] of current.snapshot.recordings.entries()) {
    if (revision && last.revision === revision && last.files?.includes(part(meta, 0))) continue
    report(`Subiendo audio ${index + 1}/${current.audio.length}`)
    for (let i = 0; i * chunk < meta.size; i++) {
      const data = await base64(current.audio[index].blob.slice(i * chunk, (i + 1) * chunk))
      await request({ op: 'upload', revision, name: part(meta, i), data })
    }
  }
  if ((await local()).hash !== current.hash)
    throw Error('Tu progreso cambió durante la subida. Sincroniza de nuevo.')
  report('Guardando tu progreso en Google…')
  const saved = await request({ op: 'write', revision, snapshot: current.snapshot })
  localStorage.setItem(
    key,
    JSON.stringify({
      revision: saved.revision,
      hash: current.hash,
      files: current.snapshot.recordings.map((a) => part(a, 0)),
    }),
  )
}

export function useCloud(available: boolean, paired: boolean) {
  const [autoPref, setAutoPref] = useState(() => localStorage.getItem('autoSync') === 'on')
  const [opening, setOpening] = useState(
    () => available && (paired || !sessionStorage.getItem('cloudRestored')),
  )
  const started = useRef(false)
  const [status, setStatus] = useState(() =>
    sessionStorage.getItem('cloudRestored')
      ? 'Copia de Google restaurada.'
      : 'Conexión guardada. Pulsa «Sincronizar ahora» para comprobarla.',
  )
  const [state, setState] = useState<'idle' | 'ok' | 'error' | 'updated'>(() =>
    sessionStorage.getItem('cloudRestored') ? 'ok' : 'idle',
  )
  useEffect(() => {
    sessionStorage.removeItem('cloudRestored')
    return subscribeCloudConfig(() => {
      setAutoPref(localStorage.getItem('autoSync') === 'on')
      setState('idle')
      setStatus('Conexión guardada. Pulsa «Sincronizar ahora» para comprobarla.')
    })
  }, [])
  const [activity, setActivity] = useState<'foreground' | 'background' | null>(null)
  const enabled = available && autoPref
  const running = useRef(false)
  const modified = useRef(false)
  const run = useCallback(async (prefer: SyncMode = 'auto', initial = false) => {
    if (running.current) return
    running.current = true
    setActivity(prefer === 'background' ? 'background' : 'foreground')
    try {
      modified.current = false
      setStatus('Preparando tu copia…')
      const sync = () => synchronize(prefer, setStatus, initial)
      const result = navigator.locks ? await navigator.locks.request('devenglish:sync', sync) : await sync()
      if (result === 'reloading') return
      if (result === 'remotePending') {
        setState('updated')
        setStatus(
          'Hay una copia nueva en Google. Pulsa «Sincronizar ahora» cuando puedas pausar la práctica.',
        )
        return
      }
      if (result === 'localPending') {
        setState('idle')
        setStatus('Pulsa «Sincronizar ahora» para subir tu copia local.')
        return
      }
      if (result === 'restored') {
        setState('ok')
        setStatus('Copia de Google restaurada.')
        return
      }
      // Dexie also announces database creation. Only mark unsaved edits if the content differs.
      if (modified.current && (await local()).hash !== readSyncHistory().hash) {
        setState('idle')
        setStatus('Hay cambios recientes. Vuelve a sincronizar.')
        return
      }
      setState('ok')
      setStatus(
        `Sincronizado · ${new Date().toLocaleTimeString('es', { hour: '2-digit', minute: '2-digit' })}`,
      )
    } catch (e) {
      setState('error')
      setStatus(
        e instanceof Error && (e.name === 'Error' || e.name === 'ApiError')
          ? e.message
          : e instanceof DOMException && e.name === 'QuotaExceededError'
            ? 'No queda espacio. Libera almacenamiento en el dispositivo y vuelve a intentarlo.'
            : 'No se pudo sincronizar. Comprueba internet y la configuración de Google e inténtalo de nuevo.',
      )
    } finally {
      setActivity(null)
      running.current = false
    }
  }, [])
  useEffect(() => {
    if (!opening || started.current) return
    started.current = true
    void run(paired || enabled ? 'auto' : 'downloadOnly', true).finally(() => setOpening(false))
  }, [opening, paired, enabled, run])
  useEffect(() => {
    if (!available) return
    const changed = (parts: Record<string, unknown>) => {
      if (!Object.keys(parts).some((k) => k.startsWith(`idb://${db.name}/`))) return
      modified.current = true
      if (!running.current) {
        setState('idle')
        setStatus('Cambios locales pendientes de sincronizar.')
      }
    }
    Dexie.on('storagemutated', changed)
    const timer =
      enabled && !opening
        ? window.setInterval(() => void run('background'), autoSyncMinutes * 60_000)
        : undefined
    return () => {
      window.clearInterval(timer)
      Dexie.on('storagemutated').unsubscribe(changed)
    }
  }, [available, enabled, opening, run])
  return {
    status: available ? status : 'Google sin configurar',
    state,
    busy: activity !== null,
    blocking: activity === 'foreground',
    opening,
    enabled,
    run,
    toggle: () => {
      const next = !enabled
      localStorage.setItem('autoSync', next ? 'on' : 'off')
      setState('idle')
      setAutoPref(next)
      setStatus(next ? 'Preparando copia…' : 'Copia automática desactivada')
      if (next) void run(readSyncHistory().revision ? 'background' : 'auto')
    },
  }
}
