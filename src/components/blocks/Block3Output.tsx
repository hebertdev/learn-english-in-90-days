import { VoiceAnalysis } from '../VoiceAnalysis'
import { modelLabel } from '../../services/models'
import { ModelCredit } from '../ModelCredit'
import { grade, limits, criteria } from '../../services/rubric'
import type { WrittenItemAiFeedback } from '../../services/aiService'
import { pending, reviewAnswers, reviewAudio } from '../../services/reviews'
import { useEffect, useState } from 'react'
import {
  AlertTriangle,
  Check,
  CheckCheck,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Mic,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Square,
  Trash2,
  Volume2,
  XCircle,
} from 'lucide-react'
import { READING_ALIGNMENTS_BY_DAY } from '../../data/alignments'
import { saveFeedback, buildRecordingId, deleteAudioRecording, saveAudioRecording } from '../../db/database'
import { useAudioRecorder } from '../../hooks/useAudioRecorder'
import { formatTimerSeconds } from '../../hooks/useBlockTimer'
import type { SpeechSynthesisController } from '../../hooks/useSpeechSynthesis'
import { useWrittenAnswers } from '../../hooks/useWrittenAnswers'
import { evaluateSpeakingMonologue, type AiRuntimeConfig } from '../../services/aiService'
import type { AudioRecordingRecord, DayLesson, DayProgressRecord } from '../../types/curriculum'
import {
  checkComprehensionAnswer,
  checkPersonalizationAnswer,
  type CheckStatus,
  type WrittenCheckResult,
} from '../../utils/writtenOutputCheck'
import { AudioBlobPlayer } from '../AudioBlobPlayer'
import { EnglishLineWithControls, SpeakButton } from '../AudioTranslateControls'

interface Block3OutputProps {
  lesson: DayLesson
  progress: DayProgressRecord
  speakingRecording: AudioRecordingRecord | undefined
  tts: SpeechSynthesisController
  aiConfig: AiRuntimeConfig
  onOpenAiSettings: () => void
  survivalSpeakingOnly?: boolean
}

function verdict(item: WrittenItemAiFeedback): CheckStatus | 'good' {
  const score = item.rubric?.score
  if (score === undefined) return item.isGood ? 'correct' : 'partial'
  return score >= 95 ? 'correct' : score >= 85 ? 'good' : score >= 60 ? 'partial' : 'error'
}
function Evaluation({ item }: { item: WrittenItemAiFeedback }) {
  const r = item.rubric
  return (
    <div className="space-y-2">
      <strong
        className={
          { correct: 'text-success', good: 'text-info', partial: 'text-warning', error: 'text-danger' }[
            verdict(item)
          ]
        }
      >
        Evaluación IA · {grade(item)}
        {r && ` · ${r.score}/100`}
      </strong>
      <ModelCredit by={item.verifiedBy} />
      <p>{item.feedbackEs}</p>
      {r && (
        <>
          {r.contradiction && (
            <p className="text-danger">
              La respuesta contradice la lectura o no responde a la pregunta. Máximo: 59 puntos.
            </p>
          )}
          {r.errors.length > 0 && <p className="font-semibold">Para repasar: {r.errors.join(' · ')}</p>}
          <p>
            <b>Recuerda:</b> {r.tipEs}
          </p>
          <details>
            <summary className="text-accent">Ver puntuación por criterio</summary>
            {criteria.map((label, i) => (
              <div className="row mt-1" key={label}>
                <span>{label}</span>
                <b>
                  {r.points[i]}/{limits[i]}
                </b>
              </div>
            ))}
          </details>
        </>
      )}
    </div>
  )
}
export function Block3Output({
  lesson,
  progress: savedProgress,
  speakingRecording,
  tts,
  aiConfig,
  onOpenAiSettings,
  survivalSpeakingOnly = false,
}: Block3OutputProps) {
  const providerLabel = modelLabel(aiConfig.text)
  const { comprehensionAnswers, personalizationAnswers, changeAnswer, flush, saveError } =
    useWrittenAnswers(savedProgress)
  const progress = { ...savedProgress, comprehensionAnswers, personalizationAnswers }
  const [showReadingReference, setShowReadingReference] = useState(false)
  const [showReadingRefEs, setShowReadingRefEs] = useState(false)
  const [showAllGuideEs, setShowAllGuideEs] = useState(false)
  const [revealedSamples, setRevealedSamples] = useState<Record<string, boolean>>({})

  // Instant local checks (keyed by `${dayId}:${id}` so switching days stays clean)
  const [compChecks, setCompChecks] = useState<Record<string, WrittenCheckResult>>({})
  const [persChecks, setPersChecks] = useState<Record<string, WrittenCheckResult>>({})

  // Written AI feedback
  const [evaluatingCompAi, setEvaluatingCompAi] = useState(false)
  const [compAiError, setCompAiError] = useState<string | null>(null)
  const [analyzingCompId, setAnalyzingCompId] = useState<string | null>(null)
  const todo = pending(lesson, savedProgress, comprehensionAnswers, personalizationAnswers)
  const compCount = todo.comprehension.length
  const personalCount = todo.personalization.length
  const hasComp = lesson.comprehension.some((q) => comprehensionAnswers[q.id]?.trim())
  const hasPersonal = lesson.personalization.some((p) => personalizationAnswers[p.id]?.trim())
  const [compAiErrorByKey, setCompAiErrorByKey] = useState<Record<string, string>>({})

  const [personalTarget, setPersonalTarget] = useState<string>()
  const evaluatingWritten = personalTarget !== undefined
  const [personalError, setPersonalError] = useState<{ id: string; message: string }>()
  const writtenAi = progress.reviewSummary ?? progress.written?.overallFeedbackEs
  const busyWriting = evaluatingWritten || evaluatingCompAi || analyzingCompId !== null
  const [writtenAiError, setWrittenAiError] = useState<string | null>(null)

  // Monologue AI feedback
  const [evaluatingMonologue, setEvaluatingMonologue] = useState(false)
  const monologueAi = speakingRecording?.feedback?.speech
  const [monologueAiError, setMonologueAiError] = useState<string | null>(null)
  const [savingMonologue, setSavingMonologue] = useState(false)
  const [monologueSaveError, setMonologueSaveError] = useState(false)

  // Speaking challenge countdown timer
  const targetSecs = lesson.speaking.durationSeconds
  const [speakRemaining, setSpeakRemaining] = useState(targetSecs)
  const [speakRunning, setSpeakRunning] = useState(false)
  const recorder = useAudioRecorder()

  useEffect(() => {
    if (!speakRunning) return
    const id = window.setInterval(() => {
      setSpeakRemaining((prev) => {
        if (prev <= 1) {
          setSpeakRunning(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [speakRunning])

  const checkKey = (id: string) => `${lesson.dayId}:${id}`

  const handleComprehensionChange = (qId: string, value: string) => {
    changeAnswer('comprehensionAnswers', qId, value)
    setCompChecks((prev) => {
      const k = checkKey(qId)
      if (!(k in prev)) return prev
      const next = { ...prev }
      delete next[k]
      return next
    })
    if (compAiErrorByKey[checkKey(qId)]) setCompAiErrorByKey((prev) => ({ ...prev, [checkKey(qId)]: '' }))
  }

  const handlePersonalizationChange = (pId: string, value: string) => {
    if (personalError?.id === pId) setPersonalError(undefined)
    setWrittenAiError(null)
    changeAnswer('personalizationAnswers', pId, value)
    setPersChecks((prev) => {
      const k = checkKey(pId)
      if (!(k in prev)) return prev
      const next = { ...prev }
      delete next[k]
      return next
    })
  }

  const handleCheckAllComprehension = () => {
    const next: Record<string, WrittenCheckResult> = {}
    for (const q of lesson.comprehension) {
      next[checkKey(q.id)] = checkComprehensionAnswer(q, progress.comprehensionAnswers[q.id] ?? '')
    }
    setCompChecks((prev) => ({ ...prev, ...next }))
  }

  const handleCheckOneComprehension = (qId: string) => {
    const q = lesson.comprehension.find((item) => item.id === qId)
    if (!q) return
    setCompChecks((prev) => ({
      ...prev,
      [checkKey(qId)]: checkComprehensionAnswer(q, progress.comprehensionAnswers[qId] ?? ''),
    }))
  }

  const handleCheckAllPersonalization = () => {
    const next: Record<string, WrittenCheckResult> = {}
    for (const p of lesson.personalization) {
      next[checkKey(p.id)] = checkPersonalizationAnswer(p, progress.personalizationAnswers[p.id] ?? '')
    }
    setPersChecks((prev) => ({ ...prev, ...next }))
  }

  const handleCheckOnePersonalization = (pId: string) => {
    const p = lesson.personalization.find((item) => item.id === pId)
    if (!p) return
    setPersChecks((prev) => ({
      ...prev,
      [checkKey(pId)]: checkPersonalizationAnswer(p, progress.personalizationAnswers[pId] ?? ''),
    }))
  }

  const cardStatusClasses = (status: CheckStatus | 'good' | undefined) => {
    if (status === 'good') return 'border-info/60 bg-info/5'
    if (status === 'correct') return 'border-success/60 bg-success/5'
    if (status === 'partial') return 'border-warning/65 bg-warning/5'
    if (status === 'error') return 'border-danger/70 bg-danger/5'
    return 'border-line bg-raised/60'
  }

  const inputStatusClasses = (status: CheckStatus | 'good' | undefined) => {
    if (status === 'good') return 'border-info/65 focus:border-info'
    if (status === 'correct') return 'border-success/65 focus:border-success'
    if (status === 'partial') return 'border-warning/70 focus:border-warning'
    if (status === 'error') return 'border-danger/75 focus:border-danger'
    return 'border-line focus:border-focus'
  }

  const compSummary = lesson.comprehension.reduce(
    (acc, q) => {
      const item = todo.items[checkKey(q.id)]
      const value = comprehensionAnswers[q.id]?.trim()
      const res = value && item?.source === value ? { status: verdict(item) } : compChecks[checkKey(q.id)]
      if (!res) return acc
      acc.checked += 1
      acc[res.status] += 1
      return acc
    },
    { checked: 0, correct: 0, good: 0, partial: 0, error: 0 },
  )

  const persSummary = lesson.personalization.reduce(
    (acc, p) => {
      const item = todo.items[`personal:${p.id}`]
      const value = personalizationAnswers[p.id]?.trim()
      const res = value && item?.source === value ? { status: verdict(item) } : persChecks[checkKey(p.id)]
      if (!res) return acc
      acc.checked += 1
      acc[res.status] += 1
      return acc
    },
    { checked: 0, correct: 0, good: 0, partial: 0, error: 0 },
  )

  const handleEvaluateAllComprehensionAi = async () => {
    if (busyWriting || !compCount) return
    if (!aiConfig.text) {
      onOpenAiSettings()
      return
    }
    setEvaluatingCompAi(true)
    setCompAiError(null)
    setCompAiErrorByKey({})
    try {
      if (!(await flush())) return
      await reviewAnswers(lesson, aiConfig, 'comprehension')
    } catch (err) {
      setCompAiError(err instanceof Error ? err.message : 'No se pudieron analizar tus respuestas con IA.')
    } finally {
      setEvaluatingCompAi(false)
    }
  }

  const handleEvaluateSingleComprehensionAi = async (qId: string) => {
    if (busyWriting || !todo.comprehension.some((q) => q.id === qId)) return
    if (!aiConfig.text) {
      onOpenAiSettings()
      return
    }
    const k = checkKey(qId)
    setAnalyzingCompId(qId)
    setCompAiError(null)
    setCompAiErrorByKey((prev) => {
      const next = { ...prev }
      delete next[k]
      return next
    })
    try {
      if (!(await flush())) return
      await reviewAnswers(lesson, aiConfig, 'comprehension', qId)
    } catch (err) {
      setCompAiErrorByKey((prev) => ({
        ...prev,
        [k]: err instanceof Error ? err.message : 'No se pudo analizar esta respuesta.',
      }))
    } finally {
      setAnalyzingCompId(null)
    }
  }

  const handleEvaluateWritten = async (id?: string) => {
    if (busyWriting || !personalCount || (id && !todo.personalization.some((p) => p.id === id))) return
    if (!aiConfig.text) {
      onOpenAiSettings()
      return
    }
    setPersonalTarget(id ?? 'all')
    setPersonalError(undefined)
    setWrittenAiError(null)
    try {
      if (!(await flush())) return
      await reviewAnswers(lesson, aiConfig, 'personalization', id)
    } catch (err) {
      const message = err instanceof Error ? err.message : 'No se pudieron evaluar tus respuestas.'
      if (id) setPersonalError({ id, message })
      else setWrittenAiError(message)
    } finally {
      setPersonalTarget(undefined)
    }
  }

  const handleStartMonologue = async () => {
    if (speakRemaining === 0) setSpeakRemaining(targetSecs)
    setMonologueSaveError(false)
    tts.stop()
    setSpeakRunning(await recorder.startRecording())
  }

  const handleStopMonologue = async () => {
    setSpeakRunning(false)
    setSavingMonologue(true)
    try {
      const result = await recorder.stopRecording()
      if (!result) return
      await saveAudioRecording({
        dayId: lesson.dayId,
        kind: 'speaking',
        phraseIndex: -1,
        blob: result.blob,
        mimeType: result.mimeType,
        durationSeconds: result.durationSeconds,
        label: lesson.speaking.title,
      })
    } catch {
      setMonologueSaveError(true)
    } finally {
      setSavingMonologue(false)
    }
  }

  const handleDeleteMonologue = async () => {
    const id = buildRecordingId(lesson.dayId, 'speaking', -1)
    await deleteAudioRecording(id)
  }

  const handleEvaluateMonologue = async () => {
    if (!speakingRecording || monologueAi || evaluatingMonologue) return
    if (!aiConfig.voice) {
      onOpenAiSettings()
      return
    }
    setEvaluatingMonologue(true)
    setMonologueAiError(null)
    try {
      await reviewAudio(speakingRecording, async () => {
        const res = await evaluateSpeakingMonologue({
          aiConfig,
          audioBlob: speakingRecording.blob,
          lesson,
        })
        await saveFeedback(speakingRecording, { speech: res, model: aiConfig.voice })
      })
    } catch (err) {
      setMonologueAiError(err instanceof Error ? err.message : 'No se pudo evaluar el monólogo.')
    } finally {
      setEvaluatingMonologue(false)
    }
  }

  return (
    <div className="space-y-6">
      {!survivalSpeakingOnly && (
        <>
          {saveError && (
            <div
              role="alert"
              className="rounded-xl border border-danger/40 bg-danger/10 px-3.5 py-2.5 text-xs text-danger"
            >
              No se pudieron guardar tus respuestas.{' '}
              <button type="button" onClick={() => void flush()} className="font-semibold underline">
                Reintentar
              </button>
            </div>
          )}
          {/* Section 1: Comprehension Without Looking */}
          <section className="space-y-4 rounded-2xl border border-line bg-surface p-5 sm:p-6">
            <div className="flex flex-col gap-3 border-b border-line pb-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-brand text-base font-bold tracking-[-0.02em] text-ink">
                  1. Responde sin mirar
                </h3>
                <p className="mt-0.5 text-xs text-muted">
                  Escucha cada pregunta con voz nativa y responde en inglés. Al activar{' '}
                  <strong className="font-semibold text-ink">ES</strong>, pasa el cursor (o toca) cualquier
                  palabra para resaltar su equivalente exacto.
                </p>
                <button className="mt-2 text-xs text-accent underline" onClick={onOpenAiSettings}>
                  Tutor IA: {providerLabel} · Cambiar
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCheckAllComprehension}
                  className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg bg-primary px-4 text-xs font-semibold text-on-primary transition-colors hover:bg-primary-hover active:bg-primary-pressed"
                >
                  <CheckCheck strokeWidth={1.75} className="h-4 w-4" />
                  Verificar todo
                </button>

                <button
                  type="button"
                  disabled={busyWriting || !compCount}
                  onClick={handleEvaluateAllComprehensionAi}
                  className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg border border-ai-border bg-ai-surface px-3.5 text-xs font-semibold text-ai transition-colors hover:border-ai/60 hover:bg-surface-hover disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {evaluatingCompAi ? (
                    <Loader2 strokeWidth={1.75} className="h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles strokeWidth={1.75} className="h-4 w-4" />
                  )}
                  {evaluatingCompAi
                    ? 'Analizando...'
                    : compCount
                      ? `Analizar pendientes (${compCount})`
                      : hasComp
                        ? 'Análisis guardado'
                        : 'Analizar con IA'}
                </button>

                <button
                  type="button"
                  onClick={() => setShowReadingReference((v) => !v)}
                  className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-lg border px-3.5 text-xs font-medium transition-colors ${
                    showReadingReference
                      ? 'border-warning/45 bg-warning/15 text-warning'
                      : 'border-line bg-surface text-ink hover:border-line-strong hover:bg-surface-hover'
                  }`}
                >
                  {showReadingReference ? (
                    <>
                      <EyeOff strokeWidth={1.75} className="h-4 w-4" />
                      Ocultar lectura
                    </>
                  ) : (
                    <>
                      <Eye strokeWidth={1.75} className="h-4 w-4 text-icon" />
                      Consultar lectura del Bloque 1
                    </>
                  )}
                </button>
              </div>
            </div>

            {compAiError && (
              <p className="rounded-xl border border-danger/40 bg-danger/10 px-3.5 py-2.5 text-xs text-danger">
                {compAiError}
              </p>
            )}

            {compSummary.checked > 0 && (
              <div className="flex flex-wrap items-center gap-2 rounded-xl border border-line bg-raised/70 px-3.5 py-2.5 text-xs">
                <span className="font-semibold text-ink">Resultado · se prioriza la IA:</span>
                {compSummary.good > 0 && (
                  <span className="font-semibold text-info">{compSummary.good} con detalles menores</span>
                )}
                {compSummary.correct > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-md bg-success/15 px-2 py-0.5 font-mono font-semibold text-success">
                    <CheckCircle2 strokeWidth={1.75} className="h-3.5 w-3.5" />
                    {compSummary.correct} correcta{compSummary.correct > 1 ? 's' : ''}
                  </span>
                )}
                {compSummary.partial > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-md bg-warning/15 px-2 py-0.5 font-mono font-semibold text-warning">
                    <AlertTriangle strokeWidth={1.75} className="h-3.5 w-3.5" />
                    {compSummary.partial} por mejorar
                  </span>
                )}
                {compSummary.error > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-md bg-danger/15 px-2 py-0.5 font-mono font-semibold text-danger">
                    <XCircle strokeWidth={1.75} className="h-3.5 w-3.5" />
                    {compSummary.error} por corregir
                  </span>
                )}
              </div>
            )}

            {showReadingReference && (
              <div className="space-y-2.5 rounded-xl border border-warning/40 bg-warning/10 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-semibold uppercase tracking-wider text-warning">
                    Referencia del Bloque 1 (Úsalo solo si te bloqueas)
                  </p>
                  <div className="flex items-center gap-2">
                    <SpeakButton
                      text={lesson.reading.sentences.map((s) => s.en).join(' ')}
                      tts={tts}
                      ttsId={`b3-ref-all-${lesson.dayId}`}
                      label="Escuchar todo"
                      compact
                    />
                    <button
                      type="button"
                      onClick={() => setShowReadingRefEs((v) => !v)}
                      className="min-h-[28px] rounded-md border border-warning/40 bg-surface px-2.5 py-1 text-[11px] font-medium text-warning transition-colors hover:bg-surface-hover"
                    >
                      {showReadingRefEs ? 'Ocultar ES' : 'Ver ES'}
                    </button>
                  </div>
                </div>
                <div className="space-y-1.5">
                  {lesson.reading.sentences.map((s, sIdx) => (
                    <EnglishLineWithControls
                      key={sIdx}
                      en={s.en}
                      es={s.es}
                      tts={tts}
                      ttsId={`b3-ref-sent-${lesson.dayId}-${sIdx}`}
                      forceShowTranslation={showReadingRefEs}
                      alignment={READING_ALIGNMENTS_BY_DAY[lesson.dayId]?.[sIdx]}
                      glossary={lesson.reading.glossary}
                      textClassName="text-xs text-ink"
                      compact
                    />
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
              {lesson.comprehension.map((q, idx) => {
                const value = progress.comprehensionAnswers[q.id] ?? ''
                const isRevealed = Boolean(revealedSamples[q.id])
                const item = todo.items[checkKey(q.id)]
                const aiItem = value.trim() && item?.source === value.trim() ? item : undefined
                const singleAiErr = compAiErrorByKey[checkKey(q.id)]
                const isAnalyzingThis = analyzingCompId === q.id
                const localCheck = aiItem ? undefined : compChecks[checkKey(q.id)]
                const status = aiItem ? verdict(aiItem) : localCheck?.status
                return (
                  <div
                    key={q.id}
                    className={`flex flex-col justify-between gap-3 rounded-xl border p-4 transition-colors ${cardStatusClasses(status)}`}
                  >
                    <div>
                      <EnglishLineWithControls
                        en={q.question}
                        es={q.questionEs}
                        tts={tts}
                        ttsId={`b3-q-${lesson.dayId}-${q.id}`}
                        prefix={`${idx + 1}.`}
                        glossary={lesson.reading.glossary}
                        textClassName="text-xs font-semibold text-ink"
                        compact
                      />
                      <p className="mt-1.5 text-xs text-muted">Pista: {q.hintEs}</p>
                      <textarea
                        aria-label={q.question}
                        disabled={evaluatingWritten || evaluatingCompAi || analyzingCompId !== null}
                        rows={2}
                        value={value}
                        onChange={(e) => handleComprehensionChange(q.id, e.target.value)}
                        onBlur={() => void flush()}
                        placeholder="Write your answer in English..."
                        className={`mt-2.5 w-full resize-none rounded-lg border bg-surface px-3 py-2 text-xs text-ink placeholder:text-disabled focus:outline-none ${inputStatusClasses(status)}`}
                      />
                    </div>

                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedSamples((prev) => ({
                                ...prev,
                                [q.id]: !prev[q.id],
                              }))
                            }
                            className="text-xs font-medium text-accent hover:underline"
                          >
                            {isRevealed ? 'Ocultar referencia' : 'Ver referencia'}
                          </button>
                          <button
                            type="button"
                            onClick={() => handleCheckOneComprehension(q.id)}
                            disabled={!!aiItem}
                            className="inline-flex items-center gap-1 rounded-md border border-line bg-surface px-2 py-0.5 text-[11px] font-medium text-ink transition-colors hover:border-line-strong hover:bg-surface-hover"
                          >
                            <CheckCheck strokeWidth={1.75} className="h-3 w-3 text-accent" />
                            Verificar
                          </button>
                          <button
                            type="button"
                            disabled={busyWriting || !!aiItem || !value.trim()}
                            onClick={() => handleEvaluateSingleComprehensionAi(q.id)}
                            title={`Analizar esta respuesta con ${providerLabel} usando el contexto de la lectura`}
                            className="inline-flex items-center gap-1 rounded-md border border-ai-border bg-ai-surface px-2 py-0.5 text-[11px] font-semibold text-ai transition-colors hover:border-ai/60 hover:bg-surface-hover disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {isAnalyzingThis ? (
                              <Loader2 strokeWidth={1.75} className="h-3 w-3 animate-spin" />
                            ) : (
                              <Sparkles strokeWidth={1.75} className="h-3 w-3" />
                            )}
                            {isAnalyzingThis ? 'IA...' : aiItem ? 'Análisis guardado' : 'Analizar IA'}
                          </button>
                        </div>

                        {localCheck ? (
                          <span
                            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                              localCheck.status === 'correct'
                                ? 'bg-success/15 text-success'
                                : localCheck.status === 'partial'
                                  ? 'bg-warning/15 text-warning'
                                  : 'bg-danger/15 text-danger'
                            }`}
                          >
                            {localCheck.status === 'correct' ? (
                              <CheckCircle2 strokeWidth={2} className="h-3.5 w-3.5" />
                            ) : localCheck.status === 'partial' ? (
                              <AlertTriangle strokeWidth={2} className="h-3.5 w-3.5" />
                            ) : (
                              <XCircle strokeWidth={2} className="h-3.5 w-3.5" />
                            )}
                            Local · {localCheck.label}
                          </span>
                        ) : (
                          value.trim().length > 0 &&
                          savedProgress.comprehensionAnswers[q.id] === value && (
                            <span className="inline-flex items-center gap-1 text-xs font-medium text-muted">
                              <Check strokeWidth={2} className="h-3.5 w-3.5 text-success" /> Guardado
                            </span>
                          )
                        )}
                      </div>

                      {localCheck && (
                        <div
                          className={`rounded-lg border px-3 py-2.5 text-xs ${
                            localCheck.status === 'correct'
                              ? 'border-success/40 bg-success/10 text-ink'
                              : localCheck.status === 'partial'
                                ? 'border-warning/45 bg-warning/10 text-ink'
                                : 'border-danger/50 bg-danger/10 text-ink'
                          }`}
                        >
                          <div className="flex items-start gap-2">
                            {localCheck.status === 'correct' ? (
                              <CheckCircle2
                                strokeWidth={1.75}
                                className="mt-0.5 h-4 w-4 shrink-0 text-success"
                              />
                            ) : localCheck.status === 'partial' ? (
                              <AlertTriangle
                                strokeWidth={1.75}
                                className="mt-0.5 h-4 w-4 shrink-0 text-warning"
                              />
                            ) : (
                              <XCircle strokeWidth={1.75} className="mt-0.5 h-4 w-4 shrink-0 text-danger" />
                            )}
                            <div className="min-w-0 flex-1 space-y-1">
                              <p className="leading-relaxed text-ink">{localCheck.feedbackEs}</p>
                              {localCheck.tipsEs && localCheck.tipsEs.length > 0 && (
                                <p className="text-[11px] text-muted">Tip: {localCheck.tipsEs.join(' ')}</p>
                              )}
                            </div>
                          </div>
                        </div>
                      )}

                      {isRevealed && (
                        <div className="rounded-lg border border-line-strong bg-selected p-3">
                          <EnglishLineWithControls
                            en={q.sampleAnswer}
                            es={q.sampleAnswerEs}
                            tts={tts}
                            ttsId={`b3-sample-${lesson.dayId}-${q.id}`}
                            glossary={lesson.reading.glossary}
                            surface="selected"
                            textClassName="text-xs text-selected-ink"
                            compact
                          />
                        </div>
                      )}

                      {singleAiErr && (
                        <p className="rounded-lg border border-danger/40 bg-danger/10 px-3 py-2 text-xs text-danger">
                          {singleAiErr}
                        </p>
                      )}

                      {aiItem && (
                        <div className="space-y-2.5 rounded-xl border border-ai-border bg-ai-surface p-3 text-xs">
                          <Evaluation item={aiItem} />

                          {aiItem.improvedEn && (
                            <div className="rounded-lg border border-line bg-surface p-2.5">
                              <p className="mb-1 text-[11px] font-semibold text-muted">
                                Mejor versión (activa ES para resaltar palabra por palabra):
                              </p>
                              <EnglishLineWithControls
                                en={aiItem.improvedEn}
                                es={aiItem.improvedEs || ''}
                                alignment={aiItem.improvedPairs}
                                glossary={lesson.reading.glossary}
                                tts={tts}
                                ttsId={`b3-ai-comp-${lesson.dayId}-${q.id}`}
                                textClassName="text-xs font-medium text-ink"
                                compact
                              />
                            </div>
                          )}

                          {aiItem.extraIdeas && aiItem.extraIdeas.length > 0 && (
                            <div className="space-y-1.5">
                              <p className="text-[11px] font-semibold text-ai">Otras ideas para responder:</p>
                              {aiItem.extraIdeas.map((idea, ideaIdx) => (
                                <div key={ideaIdx} className="rounded-lg border border-line bg-surface p-2.5">
                                  <EnglishLineWithControls
                                    en={idea.en}
                                    es={idea.es}
                                    alignment={idea.pairs}
                                    glossary={lesson.reading.glossary}
                                    tts={tts}
                                    ttsId={`b3-ai-comp-idea-${lesson.dayId}-${q.id}-${ideaIdx}`}
                                    textClassName="text-xs text-ink"
                                    compact
                                  />
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </section>

          {/* Section 2: Adaptación a tu vida */}
          <section className="space-y-4 rounded-2xl border border-line bg-surface p-5 sm:p-6">
            <div className="flex flex-col gap-3 border-b border-line pb-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-brand text-base font-bold tracking-[-0.02em] text-ink">
                  2. Adaptación a tu vida real (Personalización)
                </h3>
                <p className="mt-0.5 text-xs text-muted">
                  Completa las 3 plantillas con tu propia rutina o código real, escúchalas y léelas en voz
                  alta al menos 2 veces.
                </p>
                <button className="mt-2 text-xs text-accent underline" onClick={onOpenAiSettings}>
                  Tutor IA: {providerLabel} · Cambiar
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCheckAllPersonalization}
                  className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg bg-primary px-4 text-xs font-semibold text-on-primary transition-colors hover:bg-primary-hover active:bg-primary-pressed"
                >
                  <CheckCheck strokeWidth={1.75} className="h-4 w-4" />
                  Verificar todo
                </button>

                <button
                  type="button"
                  disabled={busyWriting || !personalCount}
                  onClick={() => handleEvaluateWritten()}
                  className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg border border-ai-border bg-ai-surface px-4 text-xs font-semibold text-ai transition-colors hover:border-ai/60 hover:bg-surface-hover disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {personalTarget === 'all' ? (
                    <Loader2 strokeWidth={1.75} className="h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles strokeWidth={1.75} className="h-4 w-4" />
                  )}
                  {personalTarget === 'all'
                    ? 'Revisando textos...'
                    : personalCount
                      ? `Corregir pendientes con IA (${personalCount})`
                      : hasPersonal
                        ? 'Correcciones guardadas'
                        : 'Corregir mis respuestas (IA)'}
                </button>
              </div>
            </div>

            {persSummary.checked > 0 && (
              <div className="flex flex-wrap items-center gap-2 rounded-xl border border-line bg-raised/70 px-3.5 py-2.5 text-xs">
                <span className="font-semibold text-ink">Resultado · se prioriza la IA:</span>
                {persSummary.good > 0 && (
                  <span className="font-semibold text-info">{persSummary.good} con detalles menores</span>
                )}
                {persSummary.correct > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-md bg-success/15 px-2 py-0.5 font-mono font-semibold text-success">
                    <CheckCircle2 strokeWidth={1.75} className="h-3.5 w-3.5" />
                    {persSummary.correct} bien hecha{persSummary.correct > 1 ? 's' : ''}
                  </span>
                )}
                {persSummary.partial > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-md bg-warning/15 px-2 py-0.5 font-mono font-semibold text-warning">
                    <AlertTriangle strokeWidth={1.75} className="h-3.5 w-3.5" />
                    {persSummary.partial} por mejorar
                  </span>
                )}
                {persSummary.error > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-md bg-danger/15 px-2 py-0.5 font-mono font-semibold text-danger">
                    <XCircle strokeWidth={1.75} className="h-3.5 w-3.5" />
                    {persSummary.error} por corregir
                  </span>
                )}
              </div>
            )}

            {writtenAiError && (
              <p className="rounded-xl border border-danger/40 bg-danger/10 px-3.5 py-2.5 text-xs text-danger">
                {writtenAiError}
              </p>
            )}

            {writtenAi && (
              <div className="rounded-xl border border-ai-border bg-ai-surface p-4 text-xs text-ink">
                <span className="font-semibold text-ai">Valoración IA: </span>
                {writtenAi}
                <ModelCredit by={progress.reviewSummaryBy} />
              </div>
            )}

            <div className="space-y-3">
              {lesson.personalization.map((p, idx) => {
                const value = progress.personalizationAnswers[p.id] ?? ''
                const item = todo.items[`personal:${p.id}`]
                const aiItem = value.trim() && item?.source === value.trim() ? item : undefined
                const localCheck = aiItem ? undefined : persChecks[checkKey(p.id)]
                const status = aiItem ? verdict(aiItem) : localCheck?.status
                return (
                  <div
                    key={p.id}
                    className={`space-y-2.5 rounded-xl border p-4 transition-colors ${cardStatusClasses(status)}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <SpeakButton
                          text={p.template}
                          tts={tts}
                          ttsId={`b3-tpl-${lesson.dayId}-${p.id}`}
                          compact
                        />
                        <span className="font-mono text-xs font-semibold text-accent">
                          Plantilla {idx + 1}: {p.template}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        {localCheck && (
                          <span
                            className={`inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-[11px] font-semibold ${
                              localCheck.status === 'correct'
                                ? 'bg-success/15 text-success'
                                : localCheck.status === 'partial'
                                  ? 'bg-warning/15 text-warning'
                                  : 'bg-danger/15 text-danger'
                            }`}
                          >
                            {localCheck.status === 'correct' ? (
                              <CheckCircle2 strokeWidth={2} className="h-3.5 w-3.5" />
                            ) : localCheck.status === 'partial' ? (
                              <AlertTriangle strokeWidth={2} className="h-3.5 w-3.5" />
                            ) : (
                              <XCircle strokeWidth={2} className="h-3.5 w-3.5" />
                            )}
                            Local · {localCheck.label}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 rounded-md border border-line bg-surface px-2 py-0.5 text-[11px] text-muted">
                          <Volume2 strokeWidth={1.75} className="h-3.5 w-3.5 text-icon" /> Dilo en voz alta
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-muted">{p.instructionEs}</p>

                    <div className="rounded-lg border border-line bg-surface p-3">
                      <EnglishLineWithControls
                        en={p.example}
                        es={p.exampleEs}
                        tts={tts}
                        ttsId={`b3-ex-${lesson.dayId}-${p.id}`}
                        prefix="Ejemplo:"
                        glossary={lesson.reading.glossary}
                        textClassName="text-xs italic text-ink"
                        compact
                      />
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        aria-label={p.instructionEs}
                        disabled={evaluatingWritten}
                        type="text"
                        value={value}
                        onChange={(e) => handlePersonalizationChange(p.id, e.target.value)}
                        onBlur={() => void flush()}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') handleCheckOnePersonalization(p.id)
                        }}
                        placeholder="Escribe tu frase completa en inglés..."
                        className={`h-10 w-full min-w-0 rounded-lg border bg-surface px-3 text-xs text-ink placeholder:text-disabled focus:outline-none lg:flex-1 ${inputStatusClasses(status)}`}
                      />
                      <button
                        type="button"
                        onClick={() => handleCheckOnePersonalization(p.id)}
                        disabled={!!aiItem || !value.trim() || busyWriting}
                        className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg border border-line bg-surface px-3 text-xs font-medium text-ink transition-colors hover:border-line-strong hover:bg-surface-hover"
                      >
                        <CheckCheck strokeWidth={1.75} className="h-3.5 w-3.5 text-accent" />
                        Verificar local
                      </button>
                      <button
                        type="button"
                        disabled={busyWriting || !value.trim() || !!aiItem}
                        onClick={() => handleEvaluateWritten(p.id)}
                        className="inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-primary px-3 text-xs font-semibold text-on-primary hover:bg-primary-hover"
                      >
                        {personalTarget === p.id ? (
                          <Loader2 size={16} className="animate-spin" />
                        ) : (
                          <Sparkles size={16} />
                        )}
                        {personalTarget === p.id
                          ? 'Verificando…'
                          : aiItem
                            ? 'IA guardada'
                            : 'Verificar con IA'}
                      </button>
                      {value.trim() && (
                        <SpeakButton
                          text={value}
                          tts={tts}
                          ttsId={`b3-user-pers-${lesson.dayId}-${p.id}`}
                          title="Escuchar tu frase en inglés"
                        />
                      )}
                    </div>

                    {personalError?.id === p.id && (
                      <p role="alert" className="text-sm text-danger">
                        {personalError.message}
                      </p>
                    )}
                    {localCheck && (
                      <div
                        className={`rounded-lg border px-3 py-2.5 text-xs ${
                          localCheck.status === 'correct'
                            ? 'border-success/40 bg-success/10 text-ink'
                            : localCheck.status === 'partial'
                              ? 'border-warning/45 bg-warning/10 text-ink'
                              : 'border-danger/50 bg-danger/10 text-ink'
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          {localCheck.status === 'correct' ? (
                            <CheckCircle2
                              strokeWidth={1.75}
                              className="mt-0.5 h-4 w-4 shrink-0 text-success"
                            />
                          ) : localCheck.status === 'partial' ? (
                            <AlertTriangle
                              strokeWidth={1.75}
                              className="mt-0.5 h-4 w-4 shrink-0 text-warning"
                            />
                          ) : (
                            <XCircle strokeWidth={1.75} className="mt-0.5 h-4 w-4 shrink-0 text-danger" />
                          )}
                          <div className="min-w-0 flex-1 space-y-1">
                            <p className="leading-relaxed text-ink">{localCheck.feedbackEs}</p>
                            {localCheck.tipsEs && localCheck.tipsEs.length > 0 && (
                              <p className="text-[11px] text-muted">Tip: {localCheck.tipsEs.join(' ')}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    )}

                    {aiItem && (
                      <div className="space-y-2.5 rounded-xl border border-ai-border bg-ai-surface p-3 text-xs">
                        <Evaluation item={aiItem} />

                        {aiItem.improvedEn && (
                          <div className="rounded-lg border border-line bg-surface p-2.5">
                            <p className="mb-1 text-[11px] font-semibold text-muted">Sugerencia natural:</p>
                            <EnglishLineWithControls
                              en={aiItem.improvedEn}
                              es={aiItem.improvedEs || ''}
                              alignment={aiItem.improvedPairs}
                              glossary={lesson.reading.glossary}
                              tts={tts}
                              ttsId={`b3-ai-pers-${lesson.dayId}-${p.id}`}
                              textClassName="text-xs font-medium text-ink"
                              compact
                            />
                          </div>
                        )}

                        {aiItem.extraIdeas && aiItem.extraIdeas.length > 0 && (
                          <div className="space-y-1.5">
                            <p className="text-[11px] font-semibold text-ai">Otras ideas naturales:</p>
                            {aiItem.extraIdeas.map((idea, ideaIdx) => (
                              <div key={ideaIdx} className="rounded-lg border border-line bg-surface p-2.5">
                                <EnglishLineWithControls
                                  en={idea.en}
                                  es={idea.es}
                                  alignment={idea.pairs}
                                  glossary={lesson.reading.glossary}
                                  tts={tts}
                                  ttsId={`b3-ai-pers-idea-${lesson.dayId}-${p.id}-${ideaIdx}`}
                                  textClassName="text-xs text-ink"
                                  compact
                                />
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </section>
        </>
      )}

      {/* Section 3: Reto Oral (Speaking Timer + Recorder + Multimodal AI Coach) */}
      <section className="space-y-4 rounded-2xl border border-line-strong bg-surface p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div className="min-w-0 flex-1 space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-selected px-2.5 py-0.5 font-mono text-xs font-semibold uppercase tabular-nums text-selected-ink">
                Reto Oral · Meta {formatTimerSeconds(targetSecs)}
              </span>
              {lesson.dayId === 0 && (
                <span className="rounded-md bg-success/15 px-2.5 py-0.5 font-mono text-xs font-semibold text-success">
                  Primera grabación
                </span>
              )}
            </div>
            <h3 className="font-brand text-lg font-bold tracking-[-0.02em] text-ink">
              {lesson.speaking.title}
            </h3>
            <div className="rounded-xl border border-line bg-raised p-3.5">
              <EnglishLineWithControls
                en={lesson.speaking.promptEn}
                es={lesson.speaking.promptEs}
                tts={tts}
                ttsId={`b3-speak-prompt-${lesson.dayId}`}
                glossary={lesson.reading.glossary}
                textClassName="text-sm font-medium text-ink"
                compact
              />
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-2">
            <div className="flex items-center gap-2 rounded-xl border border-line bg-raised px-4 py-2.5">
              <span
                className={`font-mono text-2xl font-bold tabular-nums ${
                  speakRemaining === 0 ? 'text-success' : speakRunning ? 'text-accent' : 'text-ink'
                }`}
              >
                {formatTimerSeconds(speakRemaining)}
              </span>
              <button
                type="button"
                onClick={() => setSpeakRunning((r) => !r)}
                title={speakRunning ? 'Pausar cronómetro' : 'Solo cronómetro'}
                aria-label={speakRunning ? 'Pausar cronómetro' : 'Iniciar cronómetro'}
                className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-surface text-ink transition-colors hover:bg-surface-hover"
              >
                {speakRunning ? (
                  <Pause strokeWidth={1.75} className="h-4 w-4" />
                ) : (
                  <Play strokeWidth={1.75} className="h-4 w-4" />
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setSpeakRunning(false)
                  setSpeakRemaining(targetSecs)
                }}
                title="Reiniciar cronómetro"
                aria-label="Reiniciar cronómetro"
                className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-surface text-icon transition-colors hover:bg-surface-hover hover:text-ink"
              >
                <RotateCcw strokeWidth={1.75} className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Guiding Points with Native Audio + Toggleable Spanish Translation */}
        <div className="rounded-xl border border-line bg-raised/60 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">
              Puntos guía (escucha o revisa su traducción si te bloqueas):
            </p>
            <button
              type="button"
              onClick={() => setShowAllGuideEs((v) => !v)}
              className="min-h-[28px] rounded-md border border-line bg-surface px-2.5 py-1 text-[11px] font-medium text-ink transition-colors hover:border-line-strong hover:bg-surface-hover"
            >
              {showAllGuideEs ? 'Ocultar ES' : 'Ver ES en todos'}
            </button>
          </div>
          <ul className="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {lesson.speaking.guidingPoints.map((pt, i) => (
              <li key={i} className="rounded-lg border border-line bg-surface p-3">
                <EnglishLineWithControls
                  en={pt}
                  es={lesson.speaking.guidingPointsEs[i] ?? ''}
                  tts={tts}
                  ttsId={`b3-guide-${lesson.dayId}-${i}`}
                  forceShowTranslation={showAllGuideEs}
                  glossary={lesson.reading.glossary}
                  textClassName="text-xs text-ink"
                  compact
                />
              </li>
            ))}
          </ul>
        </div>

        {recorder.error && (
          <p className="rounded-xl border border-danger/40 bg-danger/10 px-3.5 py-2.5 text-xs text-danger">
            {recorder.error}
          </p>
        )}
        {monologueSaveError && (
          <p
            role="alert"
            className="rounded-xl border border-danger/40 bg-danger/10 px-3.5 py-2.5 text-xs text-danger"
          >
            No se pudo guardar el monólogo. Comprueba el espacio disponible en el navegador e inténtalo de
            nuevo.
          </p>
        )}

        {/* Record Controls */}
        <div className="flex flex-wrap items-center gap-3">
          {recorder.isRecording ? (
            <button
              type="button"
              onClick={handleStopMonologue}
              disabled={savingMonologue}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-danger px-4 text-xs font-semibold text-on-primary transition-opacity hover:opacity-90"
            >
              <Square strokeWidth={1.75} className="h-4 w-4 fill-current" />
              Detener y guardar monólogo ({recorder.elapsedSeconds}s)
            </button>
          ) : (
            <button
              type="button"
              onClick={handleStartMonologue}
              disabled={!recorder.isSupported || savingMonologue}
              className="inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-4 text-xs font-semibold text-on-primary transition-colors hover:bg-primary-hover active:bg-primary-pressed disabled:cursor-not-allowed disabled:bg-raised disabled:text-disabled"
            >
              <Mic strokeWidth={1.75} className="h-4 w-4" />
              {savingMonologue
                ? 'Guardando monólogo…'
                : speakingRecording
                  ? 'Regrabar monólogo del día'
                  : 'Grabar monólogo con cronómetro'}
            </button>
          )}
          <span className="text-xs text-muted">
            Se guarda en tu &ldquo;Historial de mi voz&rdquo; y puedes analizarlo con{' '}
            <strong className="font-semibold text-ai">Tutor IA ({modelLabel(aiConfig.voice)})</strong>.
          </span>
        </div>

        {speakingRecording && (
          <div className="space-y-3 rounded-xl border border-success/40 bg-raised p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-1 flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
                <span className="shrink-0 self-start rounded-md bg-success/15 px-2.5 py-1 font-mono text-xs font-semibold tabular-nums text-success sm:self-center">
                  Grabado · {speakingRecording.durationSeconds}s
                </span>
                <AudioBlobPlayer blob={speakingRecording.blob} />
              </div>
              <div className="flex flex-wrap items-center gap-2 self-end sm:self-center">
                <button
                  type="button"
                  disabled={evaluatingMonologue || !!monologueAi}
                  onClick={handleEvaluateMonologue}
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-ai-border bg-ai-surface px-4 text-xs font-semibold text-ai transition-colors hover:border-ai/60 hover:bg-surface-hover disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {evaluatingMonologue ? (
                    <Loader2 strokeWidth={1.75} className="h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles strokeWidth={1.75} className="h-4 w-4" />
                  )}
                  {evaluatingMonologue
                    ? 'Escuchando monólogo...'
                    : monologueAi
                      ? 'Análisis guardado'
                      : 'Evaluar mi voz (IA)'}
                </button>
                <button
                  type="button"
                  onClick={handleDeleteMonologue}
                  disabled={savingMonologue}
                  title="Eliminar monólogo"
                  aria-label="Eliminar monólogo"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-muted transition-colors hover:bg-danger/10 hover:text-danger"
                >
                  <Trash2 strokeWidth={1.75} className="h-4 w-4" />
                </button>
              </div>
            </div>

            {monologueAiError && (
              <p className="rounded-lg border border-danger/40 bg-danger/10 px-3 py-2 text-xs text-danger">
                {monologueAiError}
              </p>
            )}

            {monologueAi && (
              <VoiceAnalysis
                speech={monologueAi}
                model={speakingRecording.feedback?.model}
                recordingId={speakingRecording.id}
                glossary={lesson.reading.glossary}
                tts={tts}
              />
            )}
          </div>
        )}
      </section>
    </div>
  )
}
