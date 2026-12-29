import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, Timer } from 'lucide-react'
import {
  createEmptyDayProgress,
  isDayCompleted,
  setDayMode,
  toggleNormalBlock,
  toggleSurvivalBlock,
} from '../db/database'
import { useSpeechSynthesis } from '../hooks/useSpeechSynthesis'
import type { AiRuntimeConfig } from '../services/aiService'
import type {
  AudioRecordingRecord,
  BlockKey,
  DayLesson,
  DayProgressRecord,
  FlashcardReviewRecord,
  SurvivalBlockKey,
} from '../types/curriculum'
import { formatSpanishDate } from '../utils/calendar2027'
import { Milestone } from './Milestone'
import { BlockTimerBar } from './BlockTimerBar'
import { Block1Input } from './blocks/Block1Input'
import { Block2Shadowing } from './blocks/Block2Shadowing'
import { Block3Output } from './blocks/Block3Output'
import { Block4Review } from './blocks/Block4Review'

interface DayWorkspaceProps {
  lesson: DayLesson
  lessonById: Map<number, DayLesson>
  progress: DayProgressRecord | undefined
  recordings: AudioRecordingRecord[]
  flashcardReviews: FlashcardReviewRecord[]
  aiConfig: AiRuntimeConfig
  onOpenAiSettings: () => void
  activeNormalTab: BlockKey
  activeSurvivalTab: SurvivalBlockKey
}

const NORMAL_TABS: Array<{
  key: BlockKey
  num: number
  label: string
  minutes: number
  title: string
  subtitle: string
}> = [
  {
    key: 'block1',
    num: 1,
    label: 'Lee y escucha',
    minutes: 30,
    title: 'Lee y escucha',
    subtitle: 'Escucha a 0.85x, entiende el contexto y explora el glosario antes de traducir.',
  },
  {
    key: 'block2',
    num: 2,
    label: 'Escucha y repite',
    minutes: 30,
    title: 'Escucha y repite',
    subtitle: 'Imita ritmo y entonación en voz alta, grábate y compara tu voz.',
  },
  {
    key: 'block3',
    num: 3,
    label: 'Escribe y habla',
    minutes: 35,
    title: 'Escribe y habla',
    subtitle: 'Responde sin mirar, adapta a tu vida real y completa tu monólogo con cronómetro.',
  },
  {
    key: 'block4',
    num: 4,
    label: 'Repasa',
    minutes: 25,
    title: 'Repasa las frases y la gramática',
    subtitle: 'Recuerda las frases de días anteriores y prueba la regla de hoy.',
  },
]

const SURVIVAL_TABS: Array<{
  key: SurvivalBlockKey
  num: number
  label: string
  minutes: number
  title: string
  subtitle: string
}> = [
  {
    key: 'reading',
    num: 1,
    label: 'Lee y escucha',
    minutes: 10,
    title: 'Escucha la lectura',
    subtitle: 'Escucha la lectura completa 2 veces y revisa las palabras clave.',
  },
  {
    key: 'flashcards',
    num: 2,
    label: 'Repasa',
    minutes: 10,
    title: 'Repasa con tarjetas',
    subtitle: 'Repasa en voz alta las frases clave de hoy y días anteriores.',
  },
  {
    key: 'speaking',
    num: 3,
    label: 'Habla',
    minutes: 5,
    title: 'Practica en voz alta',
    subtitle: 'Graba tu monólogo del día para mantener tu boca entrenada y proteger la racha.',
  },
]

export function DayWorkspace({
  lesson,
  lessonById,
  progress,
  recordings,
  flashcardReviews,
  aiConfig,
  onOpenAiSettings,
  activeNormalTab,
  activeSurvivalTab,
}: DayWorkspaceProps) {
  const navigate = useNavigate()
  const effectiveProgress = progress ?? createEmptyDayProgress(lesson.dayId)
  const isSurvival = effectiveProgress.mode === 'survival'
  const dayCompleted = isDayCompleted(effectiveProgress)

  const tts = useSpeechSynthesis(0.85)

  useEffect(() => {
    return () => {
      tts.stop()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lesson.dayId])

  const speakingRecording = recordings.find((r) => r.kind === 'speaking')

  const currentNormalMeta = NORMAL_TABS.find((t) => t.key === activeNormalTab) ?? NORMAL_TABS[0]
  const currentSurvivalMeta = SURVIVAL_TABS.find((t) => t.key === activeSurvivalTab) ?? SURVIVAL_TABS[0]

  useEffect(() => {
    const stepLabel = isSurvival
      ? `Supervivencia ${currentSurvivalMeta.num}/3`
      : `Bloque ${currentNormalMeta.num}`
    document.title = `Día ${lesson.dayId} (${stepLabel}): ${lesson.title} · DevEnglish 90`
  }, [currentNormalMeta.num, currentSurvivalMeta.num, isSurvival, lesson.dayId, lesson.title])

  const tabs = isSurvival ? SURVIVAL_TABS : NORMAL_TABS
  const current = isSurvival ? currentSurvivalMeta : currentNormalMeta
  const done = (i: number) =>
    isSurvival
      ? effectiveProgress.survivalBlocksCompleted[SURVIVAL_TABS[i].key]
      : effectiveProgress.blocksCompleted[NORMAL_TABS[i].key]
  const link = (i: number) =>
    `/day/${lesson.dayId}/` + (isSurvival ? `survival/${SURVIVAL_TABS[i].key}` : `block/${i + 1}`)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const complete = async () => {
    if (saving) return
    setSaving(true)
    setError('')
    try {
      if (!done(current.num - 1)) {
        if (isSurvival) await toggleSurvivalBlock(lesson.dayId, activeSurvivalTab)
        else await toggleNormalBlock(lesson.dayId, activeNormalTab)
      }
      const next = tabs
        .map((_, i) => (i + current.num) % tabs.length)
        .find((i) => i !== current.num - 1 && !done(i))
      void navigate(next === undefined ? '/' : link(next))
    } catch {
      setError('No se guardó el paso. Comprueba el espacio disponible y vuelve a intentarlo.')
    } finally {
      setSaving(false)
    }
  }
  const changeMode = async () => {
    tts.stop()
    await setDayMode(lesson.dayId, isSurvival ? 'normal' : 'survival')
    void navigate(`/day/${lesson.dayId}`, { replace: true })
  }
  const stop = tts.stop
  useEffect(() => {
    stop()
  }, [current.num, stop])

  return (
    <div className="lesson space-y-4">
      <div className="row">
        <Link to="/" className="quiet">
          <ArrowLeft size={17} /> Mi plan
        </Link>
        <span className="muted">{formatSpanishDate(lesson.date)}</span>
        {!dayCompleted && (
          <button className="quiet" onClick={changeMode}>
            <Timer size={16} />
            {isSurvival ? 'Sesión de 2 h' : 'Solo 25 min'}
          </button>
        )}
      </div>
      <div className="lesson-title">
        <small>
          Día {lesson.dayId} · {lesson.level} · {isSurvival ? 'Sesión corta' : 'Sesión completa'}
        </small>
        <h1>{lesson.title}</h1>
        <p>
          {lesson.dayId === 0
            ? 'Practica sin afectar tu racha. Graba tu primera presentación en el paso 3.'
            : lesson.topicEs}
        </p>
      </div>
      <nav className="steps" aria-label="Pasos de la lección">
        {tabs.map((tab, i) => (
          <Link
            aria-label={`${tab.label}, ${tab.minutes} minutos${done(i) ? ', completado' : ''}`}
            key={tab.key}
            to={link(i)}
            aria-current={tab.num === current.num ? 'step' : undefined}
          >
            <b>{done(i) ? <Check size={15} /> : tab.num}</b>
            <span>
              {tab.label}
              <small>{tab.minutes} min</small>
            </span>
          </Link>
        ))}
      </nav>
      {tts.error && (
        <p role="alert" className="panel p-4">
          {tts.error}
        </p>
      )}
      <details className="panel study-guide p-4" key={current.key}>
        <summary>Meta del día · {lesson.speaking.title}</summary>
        <p>{lesson.speaking.promptEs}</p>
        <div className="example">
          <strong>Prueba con este ejemplo</strong>
          <p lang="en">{lesson.personalization[0]?.example}</p>
          <p>{lesson.personalization[0]?.exampleEs}</p>
        </div>
        <p>
          {lesson.personalization[0]?.instructionEs} Inténtalo sin mirar el ejemplo y comprueba si puedes
          decirlo en voz alta.
        </p>
      </details>
      {!isSurvival ? (
        <>
          <BlockTimerBar
            key={`${lesson.dayId}-normal-${activeNormalTab}`}
            title={currentNormalMeta.title}
            subtitle={currentNormalMeta.subtitle}
            durationMinutes={currentNormalMeta.minutes}
            isCompleted={effectiveProgress.blocksCompleted[activeNormalTab]}
            onToggleComplete={() => void toggleNormalBlock(lesson.dayId, activeNormalTab)}
          />

          <div>
            {activeNormalTab === 'block1' && <Block1Input lesson={lesson} tts={tts} />}
            {activeNormalTab === 'block2' && (
              <Block2Shadowing
                lesson={lesson}
                tts={tts}
                recordings={recordings}
                aiConfig={aiConfig}
                onOpenAiSettings={onOpenAiSettings}
              />
            )}
            {activeNormalTab === 'block3' && (
              <Block3Output
                lesson={lesson}
                progress={effectiveProgress}
                speakingRecording={speakingRecording}
                tts={tts}
                aiConfig={aiConfig}
                onOpenAiSettings={onOpenAiSettings}
              />
            )}
            {activeNormalTab === 'block4' && (
              <Block4Review
                lesson={lesson}
                lessonById={lessonById}
                progress={effectiveProgress}
                flashcardReviews={flashcardReviews}
                tts={tts}
                aiConfig={aiConfig}
                onOpenAiSettings={onOpenAiSettings}
              />
            )}
          </div>
        </>
      ) : (
        <>
          <BlockTimerBar
            key={`${lesson.dayId}-survival-${activeSurvivalTab}`}
            title={currentSurvivalMeta.title}
            subtitle={currentSurvivalMeta.subtitle}
            durationMinutes={currentSurvivalMeta.minutes}
            isCompleted={effectiveProgress.survivalBlocksCompleted[activeSurvivalTab]}
            onToggleComplete={() => void toggleSurvivalBlock(lesson.dayId, activeSurvivalTab)}
            accent="warning"
          />

          <div>
            {activeSurvivalTab === 'reading' && <Block1Input lesson={lesson} tts={tts} compactSurvival />}
            {activeSurvivalTab === 'flashcards' && (
              <Block4Review
                lesson={lesson}
                lessonById={lessonById}
                progress={effectiveProgress}
                flashcardReviews={flashcardReviews}
                tts={tts}
                aiConfig={aiConfig}
                onOpenAiSettings={onOpenAiSettings}
                survivalFlashcardsOnly
              />
            )}
            {activeSurvivalTab === 'speaking' && (
              <Block3Output
                lesson={lesson}
                progress={effectiveProgress}
                speakingRecording={speakingRecording}
                tts={tts}
                aiConfig={aiConfig}
                onOpenAiSettings={onOpenAiSettings}
                survivalSpeakingOnly
              />
            )}
          </div>
        </>
      )}
      {((isSurvival && activeSurvivalTab === 'speaking') ||
        (!isSurvival && activeNormalTab === 'block3')) && (
        <Milestone
          lesson={lesson}
          recordings={recordings}
          aiConfig={aiConfig}
          openSettings={onOpenAiSettings}
        />
      )}
      {error && (
        <p role="alert" className="text-danger">
          {error}
        </p>
      )}
      <nav className="row panel end-step" aria-label="Continuar la práctica">
        {lesson.dayId > 0 && <Link to={`/day/${lesson.dayId - 1}`}>← Día {lesson.dayId - 1}</Link>}
        {(dayCompleted || lesson.dayId === 0) && lesson.dayId < 90 && (
          <Link to={`/day/${lesson.dayId + 1}`}>Día {lesson.dayId + 1} →</Link>
        )}
        <span>
          Paso {current.num} de {tabs.length}
        </span>
        <button disabled={saving} className="action" onClick={complete}>
          {saving ? 'Guardando…' : dayCompleted ? 'Volver al plan' : 'Completar y continuar'}{' '}
          <ArrowRight size={17} />
        </button>
      </nav>
    </div>
  )
}
