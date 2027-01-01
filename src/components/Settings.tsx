import { useEffect, useRef, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import QRCode from 'qrcode'
import googleScriptCode from '../../google/Code.gs?raw'
import {
  Cloud,
  Copy,
  Download,
  ExternalLink,
  FileCode2,
  KeyRound,
  QrCode,
  Upload,
  X,
  ShieldCheck,
  CircleCheck,
  CircleAlert,
  LoaderCircle,
} from 'lucide-react'
import { db, exportProgressBackup, importProgressBackup } from '../db/database'
import { api, verifyCloudConnection } from '../services/api'
import { configuration, models, type AiRuntimeConfig } from '../services/models'
import {
  availableModels,
  browserKey,
  legacyKeyNames,
  names,
  providers,
  saveKey,
  type Provider,
} from '../services/browserKeys'
import {
  buildPairingUrl,
  generateSyncSecret,
  readCloudConfig,
  saveCloudConfig,
} from '../services/cloudConfig'
import { autoSyncMinutes, type useCloud } from '../services/cloud'
import { getTodayLocalIso } from '../utils/calendar2027'

export function Settings({
  cloudConfigured,
  initial,
  start,
  config,
  cloud,
  close,
}: {
  cloudConfigured: boolean
  initial: 'settings' | 'cloud' | 'ai'
  start: string
  config: AiRuntimeConfig
  cloud: ReturnType<typeof useCloud>
  close: () => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const upload = useRef<HTMLInputElement>(null)
  const [tab, setTab] = useState(initial)
  const [date, setDate] = useState(start)
  const [draft, setDraft] = useState(config)
  const [backup, setBackup] = useState(!!config.backup)
  const edited = useRef({ voice: false, text: false })
  const reconcile = (current: AiRuntimeConfig, ids: string[]) =>
    configuration(
      ids,
      edited.current.text ? current.text : config.text || undefined,
      edited.current.voice ? current.voice : config.voice || undefined,
    )
  const [status, setStatus] = useState('')
  const [testing, setTesting] = useState(false)
  const [inputs, setInputs] = useState<Partial<Record<Provider, string>>>({})
  const [cloudUrl, setCloudUrl] = useState(() => readCloudConfig().url)
  const [cloudSecret, setCloudSecret] = useState(() => readCloudConfig().secret)
  const [checkingCloud, setCheckingCloud] = useState(false)
  const cloudBusy = cloud.busy || checkingCloud
  const savedCloud = readCloudConfig()
  const editedCloud = cloudUrl.trim() !== savedCloud.url || cloudSecret.trim() !== savedCloud.secret
  const [cloudNotice, setCloudNotice] = useState<{ text: string; kind: 'success' | 'error' } | null>(null)
  if (cloud.busy && cloudNotice) setCloudNotice(null)
  const [qrUrl, setQrUrl] = useState('')
  const [copiedPair, setCopiedPair] = useState(false)
  const [copiedSecret, setCopiedSecret] = useState(false)
  const [copiedScript, setCopiedScript] = useState(false)
  type Notice = { text: string; kind: 'success' | 'error' | 'busy' | 'info' }
  const [notice, setNotice] = useState<Partial<Record<Provider, Notice>>>({})
  const available = availableModels()
  const message = (p: Provider, text: string, kind: Notice['kind'] = 'info') =>
    setNotice((prev) => ({ ...prev, [p]: { text, kind } }))
  const changeKey = (p: Provider, key: string) => {
    const remove = !key
    if (remove && !confirm(`¿Borrar la clave de ${names[p]} de este navegador?`)) return false
    try {
      saveKey(p, key)
      if (remove && p === 'openai') {
        setBackup(false)
        localStorage.removeItem('devenglish.openaiBackup')
      }
      setInputs((prev) => ({ ...prev, [p]: undefined }))
      if (remove) message(p, 'Clave local eliminada.')
      const next = availableModels()
      setDraft((prev) => reconcile(prev, next))
      return true
    } catch (e) {
      message(p, (e as Error).message, 'error')
      return false
    }
  }
  const testKey = async (p: Provider, candidate = '') => {
    const saved = browserKey(p)
    if (testing || !(candidate || saved)) return
    setTesting(true)
    message(p, `Validando con ${names[p]}…`, 'busy')
    try {
      const model = models.find((m) => m.provider === p)!
      const result = await api<{ ok: boolean }>('verifyKey', {
        model: model.id,
        candidate: candidate || saved,
      })
      if (!dialog.current?.open) return
      if (result.ok !== true) throw Error('No se pudo validar la clave.')
      if (browserKey(p) !== saved) throw Error('La clave guardada cambió en otra pestaña.')
      if (candidate && !changeKey(p, candidate)) return
      message(
        p,
        candidate
          ? saved
            ? 'Clave reemplazada y conexión verificada.'
            : 'Clave guardada y conexión verificada.'
          : `Conexión verificada con ${names[p]}.`,
        'success',
      )
    } catch (e) {
      const reason =
        e instanceof TypeError || e instanceof DOMException
          ? 'No se pudo validar. Comprueba tu conexión.'
          : (e as Error).message
      message(p, reason + (candidate ? ' No se guardó la nueva clave.' : ''), 'error')
    } finally {
      setTesting(false)
    }
  }
  const saveCloud = async () => {
    if (cloudBusy) return
    setCloudNotice(null)
    setCheckingCloud(true)
    try {
      await verifyCloudConnection(cloudUrl, cloudSecret)
      if (!dialog.current?.open) return
      const current = readCloudConfig()
      if (current.url !== savedCloud.url || current.secret !== savedCloud.secret)
        throw Error('La conexión cambió en otra pestaña. Vuelve a abrir los ajustes.')
      saveCloudConfig(cloudUrl, cloudSecret)
      setQrUrl('')
      setCloudNotice({
        text: 'Conexión verificada y guardada. Pulsa «Sincronizar ahora» para actualizar tu copia.',
        kind: 'success',
      })
    } catch (e) {
      setCloudNotice({ text: `${(e as Error).message} No se guardaron cambios.`, kind: 'error' })
    } finally {
      setCheckingCloud(false)
    }
  }
  const clearCloud = () => {
    if (!confirm('¿Quitar la URL y el secreto de Google de este navegador?')) return
    saveCloudConfig('', '')
    setCloudUrl('')
    setCloudSecret('')
    setQrUrl('')
    setCloudNotice({ text: 'Conexión eliminada de este navegador.', kind: 'success' })
  }
  const makeSecret = () => {
    const next = generateSyncSecret()
    setCloudSecret(next)
    setCloudNotice({
      text: 'Secreto generado. Cópialo en Propiedades de Apps Script como SYNC_SECRET.',
      kind: 'success',
    })
  }
  const copySecret = async () => {
    if (!cloudSecret.trim()) return
    try {
      await navigator.clipboard.writeText(cloudSecret.trim())
      setCopiedSecret(true)
      setTimeout(() => setCopiedSecret(false), 2000)
    } catch {
      setCloudNotice({ text: 'No se pudo copiar automáticamente. Cópialo manualmente.', kind: 'error' })
    }
  }
  const copyScript = async () => {
    try {
      await navigator.clipboard.writeText(googleScriptCode)
      setCopiedScript(true)
      setTimeout(() => setCopiedScript(false), 2500)
    } catch {
      setCloudNotice({ text: 'No se pudo copiar Code.gs automáticamente.', kind: 'error' })
    }
  }
  const openPairing = async (open: boolean) => {
    if (!open || !cloudConfigured) return
    const link = buildPairingUrl()
    if (!link) return
    try {
      const dataUrl = await QRCode.toDataURL(link, {
        width: 220,
        margin: 2,
        color: { dark: '#0B1019', light: '#FFFFFF' },
      })
      setQrUrl(dataUrl)
    } catch {
      setQrUrl('')
      setCloudNotice({ kind: 'error', text: 'No se pudo generar el QR. Usa el enlace de vinculación.' })
    }
  }
  const copyPairingLink = async () => {
    const link = buildPairingUrl()
    if (!link) return
    try {
      await navigator.clipboard.writeText(link)
      setCopiedPair(true)
      setTimeout(() => setCopiedPair(false), 2500)
    } catch {
      setCloudNotice({ text: 'No se pudo copiar el enlace.', kind: 'error' })
    }
  }
  const legacy = useLiveQuery(() => db.appSettings.where('key').anyOf(legacyKeyNames).count(), [], 0)
  useEffect(() => {
    const el = dialog.current!
    el.showModal()
    return () => el.close()
  }, [])
  const save = async () => {
    const pending = providers.filter((p) => inputs[p]?.trim())
    if (tab === 'ai' && pending.length) {
      dialog.current?.querySelector<HTMLInputElement>(`#key-${pending[0]}`)?.focus()
      message(pending[0], 'Valida la nueva clave o cancela el cambio antes de continuar.', 'error')
      return
    }
    if (tab === 'cloud') {
      if (!editedCloud || confirm('¿Cerrar sin guardar los cambios de conexión?')) close()
      return
    }
    const selected = draft
    if (tab === 'ai')
      localStorage.setItem('devenglish.openaiBackup', String(backup && available.includes('gpt-4o-mini')))
    const pairs =
      tab === 'ai' ? { textModel: selected.text, voiceModel: selected.voice } : { startDate: date }
    await db.appSettings.bulkPut(Object.entries(pairs).map(([key, value]) => ({ key, value })))
    close()
  }
  const download = async () => {
    const data = await exportProgressBackup()
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([JSON.stringify(data)], { type: 'application/json' }))
    a.download = `devenglish-${getTodayLocalIso()}.json`
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 1000)
  }
  const test = async () => {
    setTesting(true)
    setStatus('Probando los modelos…')
    try {
      const results = []
      for (const model of new Set([draft.text, draft.voice].filter(Boolean))) {
        try {
          const reply = await api<{ ok: boolean; _verifiedBy?: string }>('ai', {
            model,
            prompt: 'Devuelve únicamente este JSON: {"ok":true}',
          })
          if (reply.ok !== true) throw Error('Respuesta inválida del modelo.')
          results.push(`✓ ${reply._verifiedBy ?? model}`)
        } catch (e) {
          results.push(`${model}: ${(e as Error).message}`)
        }
        setStatus(results.join(' · '))
      }
    } catch (e) {
      setStatus((e as Error).message)
    } finally {
      setTesting(false)
    }
  }
  return (
    <dialog
      ref={dialog}
      className="options"
      aria-label="Ajustes personales"
      onCancel={close}
      onClick={(e) => {
        if (e.target === dialog.current) close()
      }}
    >
      <header className="modal-head">
        <div className="periods">
          <button
            type="button"
            aria-pressed={tab === 'settings'}
            onClick={() => {
              setTab('settings')
              setStatus('')
            }}
          >
            Ajustes
          </button>
          <button
            type="button"
            aria-pressed={tab === 'cloud'}
            onClick={() => {
              setTab('cloud')
              setStatus('')
            }}
          >
            Google Drive
          </button>
          <button
            type="button"
            aria-pressed={tab === 'ai'}
            onClick={() => {
              setTab('ai')
              setStatus('')
            }}
          >
            Tutor IA
          </button>
        </div>
        <button type="button" className="modal-close" aria-label="Cerrar" onClick={close}>
          <X size={20} />
        </button>
      </header>
      <div className="modal-body">
        {tab === 'ai' ? (
          <>
            <h2>Claves de API</h2>
            <p>
              Conecta los proveedores que quieras usar. Si ya tienes una clave guardada, puedes probar la
              conexión o reemplazarla. La nueva clave solo se guarda si el proveedor la valida.
            </p>
            {providers.map((p) => {
              const stored = !!browserKey(p)
              const candidate = inputs[p]
              const feedback = notice[p]
              const busy = feedback?.kind === 'busy'
              return (
                <div
                  className="key-entry space-y-2 rounded-xl border border-line p-3"
                  key={p}
                  role="group"
                  aria-labelledby={`provider-${p}`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span id={`provider-${p}`} className="text-sm font-semibold">
                      {names[p]}
                      {p === 'openai' ? ' · de pago' : ''}
                    </span>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${
                        stored ? 'bg-success/10 text-success' : 'bg-raised text-muted'
                      }`}
                    >
                      {stored && <CircleCheck size={14} aria-hidden="true" />}
                      {stored ? 'Clave guardada' : 'Sin conectar'}
                    </span>
                  </div>
                  {candidate !== undefined ? (
                    <>
                      <input
                        type="password"
                        id={`key-${p}`}
                        aria-describedby={`result-${p}`}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && candidate.trim()) void testKey(p, candidate.trim())
                        }}
                        autoFocus
                        autoComplete="off"
                        spellCheck={false}
                        aria-label={`Nueva clave de ${names[p]}`}
                        placeholder={stored ? 'Pega la nueva clave' : 'Pega tu clave aquí'}
                        value={candidate}
                        disabled={testing}
                        onChange={(e) => {
                          const value = e.currentTarget.value
                          setInputs((prev) => ({ ...prev, [p]: value }))
                          message(p, '')
                        }}
                      />
                      <div className="row flex-wrap">
                        <button
                          type="button"
                          className="validate-key"
                          disabled={testing || !candidate.trim()}
                          onClick={() => testKey(p, candidate.trim())}
                        >
                          {busy ? <LoaderCircle className="animate-spin" size={18} /> : <ShieldCheck size={18} />}
                          {busy ? 'Validando…' : stored ? 'Validar y reemplazar' : 'Validar y guardar'}
                        </button>
                        <button
                          type="button"
                          disabled={testing}
                          onClick={() => {
                            setInputs((prev) => ({ ...prev, [p]: undefined }))
                            message(p, '')
                          }}
                        >
                          Cancelar
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="row flex-wrap">
                      {stored && (
                        <button
                          type="button"
                          className="validate-key"
                          disabled={testing}
                          onClick={() => testKey(p)}
                        >
                          {busy ? <LoaderCircle className="animate-spin" size={18} /> : <ShieldCheck size={18} />}
                          {busy ? 'Validando…' : 'Probar conexión'}
                        </button>
                      )}
                      <button
                        type="button"
                        className={stored ? undefined : 'validate-key'}
                        disabled={testing}
                        onClick={() => {
                          setInputs((prev) => ({ ...prev, [p]: '' }))
                          message(p, '')
                        }}
                      >
                        {stored ? 'Reemplazar clave' : `Conectar ${names[p]}`}
                      </button>
                      {stored && (
                        <button type="button" disabled={testing} onClick={() => changeKey(p, '')}>
                          Borrar clave
                        </button>
                      )}
                    </div>
                  )}
                  <div id={`result-${p}`} role="status" aria-live="polite">
                    {feedback?.text && (
                      <p className={`key-result ${feedback.kind}`}>
                        {feedback.kind === 'success' ? (
                          <CircleCheck size={19} />
                        ) : feedback.kind === 'error' ? (
                          <CircleAlert size={19} />
                        ) : null}
                        {feedback.text}
                      </p>
                    )}
                  </div>
                  {p === 'gemini' && (!stored || candidate !== undefined) && (
                    <a
                      className="inline-flex min-h-9 items-center gap-2 rounded-lg bg-selected px-3 py-2 text-xs font-semibold text-selected-ink hover:bg-raised"
                      href="https://aistudio.google.com/apikey"
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Abrir Google AI Studio en una pestaña nueva"
                    >
                      <KeyRound size={15} aria-hidden="true" />
                      Consigue tu clave en Google AI Studio
                      <ExternalLink size={14} aria-hidden="true" />
                    </a>
                  )}
                </div>
              )
            })}
            <p>
              Las claves se guardan solo en este navegador (`localStorage`) y las consultas van directo al
              proveedor de IA, sin servidor intermedio.
            </p>
            <h3>Modelos del tutor</h3>
            <p>
              Elige los modelos y pulsa Guardar ajustes. OpenAI requiere selección manual y puede generar
              cargos.
            </p>
            {legacy > 0 && (
              <div className="space-y-2">
                <p>Hay claves antiguas en IndexedDB. Pégalas arriba antes de borrar las antiguas.</p>
                <button
                  className="quiet"
                  onClick={() => {
                    if (confirm('¿Borrar las claves antiguas del navegador?'))
                      void db.appSettings.bulkDelete(legacyKeyNames)
                  }}
                >
                  Borrar claves locales antiguas
                </button>
              </div>
            )}
            <p>
              Practica sin IA o elige un modelo para cada tarea. Solo se envía contenido al proveedor cuando
              solicitas ayuda.
            </p>
            {(['voice', 'text'] as const).map((k) => (
              <label key={k}>
                {k === 'voice' ? 'Voz y pronunciación' : 'Escritura y conversación'}
                <select
                  value={draft[k]}
                  onChange={(e) => {
                    edited.current[k] = true
                    setStatus('')
                    setDraft({ ...draft, [k]: e.target.value })
                  }}
                >
                  <option value="">Sin IA</option>
                  {models
                    .filter((m) => k === 'text' || m.audio)
                    .map((m) => (
                      <option key={m.id} value={m.id} disabled={!available.includes(m.id)}>
                        {m.name}
                        {!available.includes(m.id) ? ' · falta clave' : ''}
                      </option>
                    ))}
                </select>
              </label>
            ))}
            <div className="space-y-2 rounded-xl border border-line p-3">
              <label className="choice">
                <input
                  type="checkbox"
                  checked={backup && available.includes('gpt-4o-mini')}
                  disabled={!available.includes('gpt-4o-mini')}
                  onChange={(e) => setBackup(e.target.checked)}
                />
                Usar OpenAI de respaldo (pago)
              </label>
              <p>
                Solo en este navegador. Si Google u OpenRouter alcanzan el límite o el servicio falla, se
                envía un intento a GPT-4o mini para texto o GPT Audio mini para voz. Puede generar cargos. Si
                eliges «Sin IA» para una tarea, el respaldo tampoco se usará para ella.
              </p>
              {!available.includes('gpt-4o-mini') && <p>Configura tu clave de OpenAI para habilitarlo.</p>}
            </div>
            {draft.text === 'openrouter/free' && (
              <p>
                OpenRouter elige un modelo gratuito en cada solicitud. Verás cuál respondió junto al
                resultado.
              </p>
            )}
            {!draft.voice && (
              <p>
                El análisis de grabaciones está desactivado. Para usar OpenAI en voz elige Audio mini. La
                lectura en voz alta usa el navegador.
              </p>
            )}
            <p>
              Usa un proyecto de Gemini del nivel gratuito. Google puede usar los datos para mejorar sus
              productos.
            </p>
            <p>
              La prueba envía texto a los modelos seleccionados sin usar el respaldo. Para comprobar la voz,
              analiza una grabación.
            </p>
            <button className="quiet" disabled={testing || !(draft.text || draft.voice)} onClick={test}>
              Probar conexión con texto
            </button>
          </>
        ) : tab === 'cloud' ? (
          <>
            <h2>
              <Cloud size={20} style={{ display: 'inline', verticalAlign: '-3px', marginRight: 6 }} />
              Google Sheets y Drive
            </h2>
            {!checkingCloud && (!cloudNotice || cloud.busy) && (
              <p className={`sync-status ${cloud.state}`} role="status" aria-live="polite">
                {cloud.status}
              </p>
            )}
            <div className="key-entry">
              <label>
                URL de Apps Script
                <input
                  type="url"
                  autoComplete="off"
                  spellCheck={false}
                  placeholder="https://script.google.com/macros/s/…/exec"
                  value={cloudUrl}
                  disabled={cloudBusy}
                  onChange={(e) => {
                    setCloudUrl(e.target.value)
                    setCloudNotice(null)
                  }}
                />
              </label>
              <label>
                Secreto (SYNC_SECRET)
                <input
                  type="password"
                  autoComplete="off"
                  spellCheck={false}
                  placeholder="Mínimo 32 caracteres"
                  value={cloudSecret}
                  disabled={cloudBusy}
                  onChange={(e) => {
                    setCloudSecret(e.target.value)
                    setCloudNotice(null)
                  }}
                />
              </label>
              <div className="row">
                <button type="button" disabled={cloudBusy} onClick={makeSecret}>
                  <KeyRound size={15} />
                  Generar secreto
                </button>
                {cloudSecret.trim().length > 0 && (
                  <button type="button" disabled={cloudBusy} onClick={() => void copySecret()}>
                    <Copy size={15} />
                    {copiedSecret ? 'Copiado' : 'Copiar secreto'}
                  </button>
                )}
              </div>
              <div className="row">
                <button
                  type="button"
                  className="validate-key"
                  disabled={cloudBusy}
                  aria-busy={checkingCloud}
                  onClick={saveCloud}
                >
                  {checkingCloud ? (
                    <>
                      <LoaderCircle aria-hidden="true" className="animate-spin" size={17} /> Verificando…
                    </>
                  ) : (
                    'Guardar conexión'
                  )}
                </button>
                {cloudConfigured && (
                  <button type="button" disabled={cloudBusy} onClick={clearCloud}>
                    Desconectar
                  </button>
                )}
              </div>
              {checkingCloud && <p role="status">Comprobando la URL y el secreto con Google…</p>}
              {cloudNotice && !cloud.busy && (
                <p className={`key-result ${cloudNotice.kind}`} role="status">
                  {cloudNotice.kind === 'success' ? <CircleCheck size={19} /> : <CircleAlert size={19} />}
                  {cloudNotice.text}
                </p>
              )}
            </div>
            {cloudConfigured && editedCloud ? (
              <p role="status">
                Hay cambios sin guardar. La conexión anterior sigue activa hasta que guardes la nueva.
              </p>
            ) : cloudConfigured ? (
              <>
                <label className="choice">
                  <input
                    type="checkbox"
                    aria-describedby="auto-sync-help"
                    checked={cloud.enabled}
                    disabled={cloudBusy}
                    onChange={() => {
                      setCloudNotice(null)
                      cloud.toggle()
                    }}
                  />
                  Sincronización automática
                </label>
                <p id="auto-sync-help">
                  Al activarla, tus datos se sincronizan en segundo plano{' '}
                  <strong>cada {autoSyncMinutes} minutos</strong> mientras la app esté abierta.
                </p>
                <details>
                  <summary>¿Qué se sincroniza?</summary>
                  <p>
                    Progreso, preferencias, correcciones y grabaciones de repetición, monólogos y controles.
                    De las tarjetas se sincronizan las marcas de repaso. Tus intentos (texto, audio y
                    análisis) y las claves de IA se quedan en este navegador.
                  </p>
                  <p>
                    La app consulta Google al abrirse incluso si desactivas la subida automática. Si hay una
                    copia nueva durante una lección, podrás aplicarla al terminar. Los archivos antiguos
                    permanecen en Drive.
                  </p>
                </details>
                <button className="quiet" disabled={cloudBusy} onClick={() => void cloud.run()}>
                  Sincronizar ahora
                </button>
                <details
                  className="pair-box"
                  onToggle={(e) => void openPairing((e.currentTarget as HTMLDetailsElement).open)}
                >
                  <summary>
                    <QrCode size={16} /> Vincular otro dispositivo (QR o enlace)
                  </summary>
                  <div className="pair-content">
                    <p>
                      Escanea este QR desde tu teléfono o copia el enlace para configurar tu Google Sheets y
                      Drive. Acepta solo enlaces que hayas generado tú.
                    </p>
                    {qrUrl && (
                      <div className="pair-qr-wrap">
                        <img
                          src={qrUrl}
                          alt="Código QR para vincular otro dispositivo"
                          className="pair-qr"
                          width={220}
                          height={220}
                        />
                      </div>
                    )}
                    <button type="button" className="quiet" onClick={() => void copyPairingLink()}>
                      <Copy size={15} />
                      {copiedPair ? 'Enlace copiado' : 'Copiar enlace de vinculación'}
                    </button>
                    <p className="pair-warn">
                      El QR y el enlace contienen tu secreto de sincronización (solo en el fragmento{' '}
                      <code>#sync=</code>, la app lo envía a tu script al sincronizar). No los compartas con
                      nadie.
                    </p>
                  </div>
                </details>
                <details>
                  <summary>Resolver diferencias entre dispositivos</summary>
                  <p>
                    Si ambos cambiaron, no se mezclan. Exporta primero el JSON desde Ajustes (sin voz).
                    «Conservar este dispositivo» reemplaza la copia en Google. «Conservar Google» sustituye
                    los datos locales, incluidos los audios. Si se cortó internet, prueba primero «Sincronizar
                    ahora».
                  </p>
                  <div className="row">
                    <button
                      disabled={cloudBusy}
                      onClick={() =>
                        confirm('¿Reemplazar el progreso de Google con el de este dispositivo?') &&
                        void cloud.run('local')
                      }
                    >
                      Conservar este dispositivo
                    </button>
                    <button
                      disabled={cloudBusy}
                      onClick={() =>
                        confirm('¿Reemplazar los datos locales con la copia de Google?') &&
                        void cloud.run('remote')
                      }
                    >
                      Conservar Google
                    </button>
                  </div>
                </details>
              </>
            ) : (
              <p>
                Mientras no conectes Google, tus prácticas se guardan en modo local en este navegador. Sigue
                la guía de abajo para activar tu copia privada en Drive y Sheets (solo se hace una vez).
              </p>
            )}
            <details className="pair-box guide-box" open={!cloudConfigured}>
              <summary>
                <FileCode2 size={16} /> Cómo conectar Google paso a paso
              </summary>
              <div className="pair-content">
                <p>
                  No tienes que crear a mano la hoja de Sheets ni la carpeta de Drive: el script los crea
                  automáticamente en tu propia cuenta de Google.
                </p>
                <ol className="guide-steps">
                  <li>
                    Pulsa arriba <strong>Generar secreto</strong> y luego <strong>Copiar secreto</strong>.
                  </li>
                  <li>
                    Abre Apps Script, ponle nombre (ej. <code>DevEnglish 90</code>), borra el código inicial,
                    pega nuestro código y <strong>guarda con Ctrl + S</strong> (o el icono del disquete 💾).{' '}
                    <em>
                      Importante: si no guardas primero, arriba dirá «Cambios sin guardar» y «Sin funciones».
                    </em>
                    <div className="guide-actions">
                      <button type="button" className="quiet" onClick={() => void copyScript()}>
                        <Copy size={15} />
                        {copiedScript ? 'Code.gs copiado' : 'Copiar código Code.gs'}
                      </button>
                      <a
                        className="quiet"
                        href="https://script.google.com/home/projects/create"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink size={15} />
                        Abrir Apps Script
                      </a>
                    </div>
                  </li>
                  <li>
                    En la barra vertical izquierda de Apps Script, pulsa el{' '}
                    <strong>último icono de abajo (engranaje ⚙️ · Configuración del proyecto)</strong>, baja
                    hasta el final a <strong>Propiedades de la secuencia de comandos</strong>, pulsa{' '}
                    <strong>Agregar propiedad</strong>, escribe <code>SYNC_SECRET</code>, pega tu secreto del
                    paso 1 y guarda.
                  </li>
                  <li>
                    Vuelve al icono <code>&lt; &gt;</code> (Editor) en la barra izquierda, verifica que arriba
                    diga <code>preparar</code> y pulsa <strong>▶ Ejecutar</strong>.
                  </li>
                  <li>
                    Pulsa <strong>Revisar permisos</strong>. Comprueba tu cuenta y el código antes de permitir
                    el acceso a Drive y Hojas de cálculo. Si Google indica que la app no está verificada,
                    continúa solo si es tu propio proyecto y entiendes los permisos. Si tienes dudas, cancela
                    y usa el modo local.
                    <br />• Al terminar verás en el <strong>Registro de ejecución</strong> los enlaces de tu
                    hoja y tu carpeta de audios recién creadas.
                  </li>
                  <li>
                    Arriba a la derecha pulsa{' '}
                    <strong>Implementar → Nueva implementación → ⚙️ Aplicación web</strong> (
                    <em>Ejecutar como: Yo</em>, <em>Quién tiene acceso: Cualquier persona</em>) →{' '}
                    <strong>Implementar</strong>. Copia la URL terminada en <code>/exec</code>, pégala arriba
                    y pulsa <strong>Guardar conexión</strong>. Espera a que Google confirme el acceso. El
                    servicio será público y tu secreto protege el acceso. No lo compartas.
                  </li>
                  <li>
                    Pulsa <strong>Sincronizar ahora</strong>. Espera la confirmación antes de abrir otro
                    dispositivo o activar la copia automática.
                  </li>
                </ol>
              </div>
            </details>
          </>
        ) : (
          <>
            <h2>Ajustes del plan</h2>
            <label>
              Fecha del día 1
              <input
                type="date"
                value={date}
                min="2000-01-01"
                max="2099-12-31"
                onChange={(e) => setDate(e.target.value)}
              />
            </label>
            <button className="quiet" onClick={() => setDate(getTodayLocalIso())}>
              Empezar hoy
            </button>
            <p>Las fechas del plan cambian sin borrar lo que llevas hecho.</p>
            <h3>
              <Cloud size={19} /> Sincronización en la nube
            </h3>
            <p className={`sync-status ${cloud.state}`} role="status" aria-live="polite">
              {cloud.status}
            </p>
            <button type="button" className="quiet" onClick={() => setTab('cloud')}>
              <Cloud size={16} />
              {cloudConfigured ? 'Gestionar Google Drive y QR' : 'Configurar Google Sheets y Drive'}
            </button>
            <h3>Respaldo JSON sin audios</h3>
            <p>Incluye las marcas de repaso. Los intentos de las tarjetas y sus análisis quedan fuera.</p>
            <div className="row">
              <button className="quiet" onClick={download}>
                <Download size={16} />
                Exportar
              </button>
              <button className="quiet" onClick={() => upload.current?.click()}>
                <Upload size={16} />
                Importar
              </button>
              <input
                hidden
                ref={upload}
                type="file"
                accept=".json"
                onChange={async (e) => {
                  const file = e.target.files?.[0]
                  e.target.value = ''
                  if (!file || !confirm('¿Importar este respaldo y actualizar los días incluidos?')) return
                  try {
                    if (file.size > 20_000_000) {
                      setStatus('El archivo supera 20 MB. Elige un respaldo JSON sin audios.')
                      return
                    }
                    setStatus('Comprobando respaldo…')
                    const res = await importProgressBackup(JSON.parse(await file.text()))
                    window.alert(
                      `Respaldo importado: ${res.daysImported} días y ${res.reviewsImported} tarjetas. Se actualizará el plan.`,
                    )
                    location.reload()
                  } catch (error) {
                    setStatus(
                      error instanceof Error && error.name === 'Error'
                        ? error.message
                        : 'No se pudo importar. Comprueba el formato JSON y el espacio disponible.',
                    )
                  }
                }}
              />
            </div>
            <p>
              Todo se guarda localmente en este navegador (IndexedDB y localStorage). Usa un perfil personal y
              exporta una copia antes de borrar datos. La navegación privada puede eliminarlos al cerrar.
            </p>
          </>
        )}
      </div>
      <footer className="modal-foot">
        {status && <p role="status">{status}</p>}
        <button
          type="button"
          className="action"
          disabled={testing || !date || date < '2000-01-01' || date > '2099-12-31'}
          onClick={save}
        >
          {tab === 'cloud' ? 'Cerrar' : 'Guardar ajustes'}
        </button>
      </footer>
    </dialog>
  )
}
