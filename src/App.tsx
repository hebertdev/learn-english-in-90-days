import { lazy, Suspense, useEffect, useMemo, useState, useSyncExternalStore } from 'react'
import { availableModels, keyPresence, legacyKeyNames, subscribeKeys } from './services/browserKeys'
import { onOtherTabSignOut } from './services/signOut'
import { Link, Navigate, NavLink, Route, Routes, useLocation, useNavigate, useParams } from 'react-router-dom'
import { useLiveQuery } from 'dexie-react-hooks'
import {
  BookOpen,
  Mic,
  Settings2,
  Sparkles,
  Sun,
  Moon,
  Cloud,
  CloudOff,
  Download,
  Globe,
  RefreshCw,
  LogOut,
  X,
} from 'lucide-react'
import { db, getMaxUnlockedDay } from './db/database'
import { CURRICULUM_LESSONS } from './data/curriculum'
import { getDateIsoForDayId, DEFAULT_START } from './utils/calendar2027'
import { useTheme } from './hooks/useTheme'
import { usePwaInstall } from './hooks/usePwaInstall'
import { configuration, type AiRuntimeConfig } from './services/models'
import { useCloud } from './services/cloud'
import { isCloudConfigured, subscribeCloudConfig } from './services/cloudConfig'
import { Plan } from './components/Plan'
import { SyncDialog } from './components/SyncDialog'
import { SignOutDialog } from './components/SignOutDialog'
import { VoiceHistoryView } from './components/VoiceHistoryView'
import { NotFoundView } from './components/NotFoundView'
import type {
  DayLesson,
  DayProgressRecord,
  BlockKey,
  SurvivalBlockKey,
  AudioRecordingRecord,
} from './types/curriculum'

const Settings = lazy(() => import('./components/Settings').then((module) => ({ default: module.Settings })))
const DayWorkspace = lazy(() =>
  import('./components/DayWorkspace').then((module) => ({ default: module.DayWorkspace })),
)

function Day({
  lessons,
  progress,
  recordings,
  config,
  maxUnlockedDay,
  settings,
}: {
  lessons: Map<number, DayLesson>
  progress: Map<number, DayProgressRecord>
  recordings: AudioRecordingRecord[]
  config: AiRuntimeConfig
  maxUnlockedDay: number
  settings: () => void
}) {
  const { dayId, block, step } = useParams()
  const id = /^\d+$/.test(dayId ?? '') ? Number(dayId) : -1
  const reviews = useLiveQuery(() => db.flashcardReviews.where('dayId').equals(id).toArray(), [id], [])
  const lesson = lessons.get(id)
  if (id === 0) return <Navigate to="/day/1" replace />
  if (
    !lesson ||
    (block && !/^[1-4]$/.test(block)) ||
    (step && !['reading', 'flashcards', 'speaking'].includes(step))
  )
    return <NotFoundView currentDayId={maxUnlockedDay} />
  if (id > maxUnlockedDay) return <Navigate to={`/day/${maxUnlockedDay}`} replace />
  const state = progress.get(id)
  const keys: BlockKey[] = ['block1', 'block2', 'block3', 'block4']
  const short: SurvivalBlockKey[] = ['reading', 'flashcards', 'speaking']
  const normal = keys[Number(block) - 1] ?? keys.find((k) => !state?.blocksCompleted[k]) ?? 'block1'
  const quick =
    short.find((k) => k === step) ?? short.find((k) => !state?.survivalBlocksCompleted[k]) ?? 'reading'
  return (
    <Suspense fallback={<p role="status">Abriendo lección…</p>}>
      <DayWorkspace
        key={id}
        lesson={lesson}
        lessonById={lessons}
        progress={state}
        recordings={recordings.filter((a) => a.dayId === id)}
        flashcardReviews={reviews}
        aiConfig={config}
        onOpenAiSettings={settings}
        activeNormalTab={normal}
        activeSurvivalTab={quick}
      />
    </Suspense>
  )
}

export default function App({ paired }: { paired: boolean }) {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const { theme, setTheme, toggleTheme } = useTheme()
  const pwa = usePwaInstall()
  const [modal, setModal] = useState<'settings' | 'cloud' | 'ai'>()
  const [pairedBanner, setPairedBanner] = useState(paired)
  const [confirmSignOut, setConfirmSignOut] = useState(false)
  const [signedOut, setSignedOut] = useState(false)
  const finishSignOut = () => {
    setConfirmSignOut(false)
    setModal(undefined)
    setPairedBanner(false)
    setSignedOut(true)
  }
  useEffect(() => onOtherTabSignOut(finishSignOut), [])
  useEffect(() => {
    if (!signedOut) return
    const timer = window.setTimeout(() => setSignedOut(false), 5000)
    return () => window.clearTimeout(timer)
  }, [signedOut])
  const cloudConfigured = useSyncExternalStore(subscribeCloudConfig, isCloudConfigured)
  const cloud = useCloud(cloudConfigured, paired)
  const settings = useLiveQuery(() => db.appSettings.toArray())
  const days = useLiveQuery(() => db.dayProgress.toArray())
  const recordings = useLiveQuery(() => db.audioRecordings.toArray())
  const prefs = Object.fromEntries((settings ?? []).map((s) => [s.key, s.value]))
  const start = String(prefs.startDate || DEFAULT_START)
  const lessons = useMemo(
    () =>
      new Map(CURRICULUM_LESSONS.map((l) => [l.dayId, { ...l, date: getDateIsoForDayId(l.dayId, start) }])),
    [start],
  )
  const progress = useMemo(
    () => new Map((days ?? []).filter((d) => lessons.has(d.dayId)).map((d) => [d.dayId, d])),
    [days, lessons],
  )
  const presence = useSyncExternalStore(subscribeKeys, keyPresence)
  const available = availableModels(presence)
  const config = configuration(available, prefs.textModel, prefs.voiceModel)
  config.backup =
    available.includes('gpt-4o-mini') && localStorage.getItem('devenglish.openaiBackup') === 'true'
  useEffect(() => {
    if (prefs.theme === 'dark' || prefs.theme === 'light') setTheme(prefs.theme)
  }, [prefs.theme, setTheme])
  useEffect(() => {
    window.scrollTo(0, 0)
    if (pathname === '/') document.title = 'DevEnglish 90 | Inglés para desarrolladores en 90 días'
    if (pathname === '/voice') document.title = 'Mi voz · DevEnglish 90'
  }, [pathname])
  if (!settings || !days || !recordings)
    return (
      <div role="status" className="loading">
        <img src="/favicon.svg" width={48} height={48} alt="DevEnglish 90" />
        Abriendo tu plan…
      </div>
    )
  const maxUnlockedDay = getMaxUnlockedDay(progress)
  const hasCredentials = cloudConfigured || presence || settings.some((s) => legacyKeyNames.includes(s.key))
  const day = (
    <Day
      lessons={lessons}
      progress={progress}
      config={config}
      recordings={recordings}
      maxUnlockedDay={maxUnlockedDay}
      settings={() => setModal('ai')}
    />
  )

  return (
    <>
      <a className="skip" href="#contenido">
        Saltar al contenido
      </a>
      <header className="top">
        <div className="shell">
          <Link to="/">
            <span className="brand">
              <img src="/favicon.svg" alt="" className="brand-logo" width={34} height={34} />
              <span className="brand-text">
                <span className="brand-name">
                  DevEnglish <b>90</b>
                </span>
                <span className="brand-by">by hebertdev</span>
              </span>
            </span>
          </Link>
          <nav aria-label="Navegación principal" className="main-nav">
            <NavLink to="/" className={pathname !== '/voice' ? 'active' : ''}>
              <BookOpen />
              Mi plan
            </NavLink>
            <NavLink to="/voice">
              <Mic />
              Mi voz
            </NavLink>
            <button onClick={() => setModal('ai')}>
              <Sparkles />
              Tutor IA
            </button>
            <button onClick={() => setModal('settings')}>
              <Settings2 />
              Ajustes
            </button>
          </nav>
          <div className="tools">
            {pwa.canInstall && (
              <button
                type="button"
                aria-label="Descargar app"
                className="install-btn"
                onClick={() => void pwa.install()}
              >
                <Download size={16} />
                <span>Descargar app</span>
              </button>
            )}
            <div className="sync-controls">
              <button
                type="button"
                className={`sync-btn ${cloudConfigured && !cloud.busy ? (cloud.state === 'ok' ? 'connected' : cloud.state) : ''}`}
                title={
                  cloudConfigured
                    ? `Ajustes de Google · ${cloud.status}`
                    : 'Sincronizar con Google Drive y Sheets'
                }
                aria-label={
                  cloudConfigured
                    ? `Ajustes de Google · ${cloud.status}`
                    : 'Sincronizar con Google Drive y Sheets'
                }
                onClick={() => setModal('cloud')}
              >
                {cloudConfigured && (cloud.busy || cloud.state !== 'error') ? (
                  <Cloud size={17} />
                ) : (
                  <CloudOff size={17} />
                )}
                <span>
                  {cloud.busy
                    ? 'Sincronizando…'
                    : cloudConfigured && cloud.state === 'error'
                      ? 'Revisar copia'
                      : cloudConfigured && cloud.state === 'updated'
                        ? 'Copia nueva'
                        : cloudConfigured && cloud.state === 'ok'
                          ? 'Sincronizado'
                          : cloudConfigured
                            ? 'Pendiente'
                            : 'Sincronizar'}
                </span>
              </button>
              {cloudConfigured && (
                <button
                  type="button"
                  className="sync-now"
                  title="Sincronizar ahora"
                  aria-label="Sincronizar ahora"
                  disabled={cloud.busy}
                  onClick={() => void cloud.run()}
                >
                  <RefreshCw size={16} className={cloud.busy ? 'animate-spin' : ''} />
                </button>
              )}
            </div>
            <button
              aria-label="Cambiar tema"
              onClick={() => {
                toggleTheme()
                void db.appSettings.put({ key: 'theme', value: theme === 'dark' ? 'light' : 'dark' })
              }}
            >
              {theme === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
            </button>
            {hasCredentials && (
              <button
                type="button"
                className="sign-out-btn"
                title="Cerrar sesión"
                aria-label="Cerrar sesión"
                onClick={() => setConfirmSignOut(true)}
              >
                <LogOut size={18} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </header>
      <main id="contenido" tabIndex={-1} className="shell study">
        <Routes location={cloud.opening ? '/' : undefined}>
          <Route
            path="/"
            element={
              <Plan
                key={cloud.opening ? 'preview' : 'plan'}
                lessons={lessons}
                start={start}
                progress={progress}
                recordings={recordings}
                openSettings={() => setModal('settings')}
                onOpen={(id) => void navigate(`/day/${id}`)}
              />
            }
          />
          <Route
            path="/voice"
            element={
              <VoiceHistoryView
                recordings={recordings}
                lessonById={lessons}
                firstDayMode={progress.get(1)?.mode}
              />
            }
          />
          <Route path="/day/:dayId" element={day} />
          <Route path="/day/:dayId/block/:block" element={day} />
          <Route path="/day/:dayId/survival/:step" element={day} />
          <Route path="*" element={<NotFoundView currentDayId={maxUnlockedDay} />} />
        </Routes>
      </main>
      <footer className="mini-footer">
        <div className="shell">
          <span className="mini-footer-note">
            DevEnglish 90 · Proyecto Open Source
            <br />
            Puedes usar, estudiar, modificar y distribuir el proyecto conforme a la licencia MIT.
          </span>
          <div className="mini-footer-links">
            <a href="https://hebertdev.com" target="_blank" rel="noopener noreferrer">
              <Globe size={14} />
              Creador: Hebertdev
            </a>
            <a href="https://tinkulabs.com" target="_blank" rel="noopener noreferrer">
              TinkuLabs
            </a>
            <a
              href="https://github.com/hebertdev/learn-english-in-90-days/blob/master/LICENSE"
              target="_blank"
              rel="noopener noreferrer"
            >
              Licencia MIT
            </a>
            <a
              href="https://github.com/hebertdev/learn-english-in-90-days"
              target="_blank"
              rel="noopener noreferrer"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
              </svg>
              GitHub
            </a>
          </div>
        </div>
      </footer>
      {pairedBanner && !cloud.opening && (
        <div className="ios-install-banner" role="status">
          <p>
            <strong>Dispositivo vinculado</strong> con Google Sheets y Drive. {cloud.status}
          </p>
          <button type="button" aria-label="Cerrar aviso" onClick={() => setPairedBanner(false)}>
            <X size={18} />
          </button>
        </div>
      )}
      {pwa.iosHint && (
        <div className="ios-install-banner" role="dialog" aria-label="Instalar DevEnglish 90">
          <p>
            Para instalar <strong>DevEnglish 90</strong> en iOS, toca <strong>Compartir</strong> y elige{' '}
            <strong>«Añadir a pantalla de inicio»</strong>.
          </p>
          <button type="button" aria-label="Cerrar aviso" onClick={pwa.closeIosHint}>
            <X size={18} />
          </button>
        </div>
      )}
      {confirmSignOut && (
        <SignOutDialog
          syncing={cloud.busy}
          synced={cloudConfigured && cloud.state === 'ok'}
          close={() => setConfirmSignOut(false)}
          done={finishSignOut}
        />
      )}
      {signedOut && (
        <div role="status" className="ios-install-banner">
          <p>
            <strong>Sesión cerrada.</strong> Puedes seguir practicando en modo local.
          </p>
          <button type="button" aria-label="Cerrar aviso" onClick={() => setSignedOut(false)}>
            <X size={18} />
          </button>
        </div>
      )}
      {modal && (
        <Suspense
          fallback={
            <p className="ios-install-banner" role="status">
              Abriendo ajustes…
            </p>
          }
        >
          <Settings
            cloudConfigured={cloudConfigured}
            initial={modal}
            start={start}
            config={config}
            cloud={cloud}
            close={() => setModal(undefined)}
          />
        </Suspense>
      )}
      {(cloud.opening || cloud.blocking) && (
        <SyncDialog status={cloud.busy ? cloud.status : 'Preparando tu copia…'} />
      )}
    </>
  )
}
