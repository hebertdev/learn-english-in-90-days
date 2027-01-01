import { modelLabel } from '../../services/models'
import { ModelCredit } from '../ModelCredit'
import { useMemo, useState } from 'react'
import { useLiveQuery } from 'dexie-react-hooks'
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Layers,
  Loader2,
  Mic,
  Sparkles,
  Square,
  XCircle,
} from 'lucide-react'
import { db, saveFlashcardReview, updateDayProgress, updateFlashcardAttempt } from '../../db/database'
import { once } from '../../services/reviews'
import { frequentErrors } from '../../services/rubric'
import { useAudioRecorder } from '../../hooks/useAudioRecorder'
import type { SpeechSynthesisController } from '../../hooks/useSpeechSynthesis'
import { evaluateGrammarAnswer, generateExtraPractice, type AiRuntimeConfig } from '../../services/aiService'
import type {
  DayLesson,
  DayProgressRecord,
  FlashcardRating,
  FlashcardReviewRecord,
} from '../../types/curriculum'
import { buildSrsDeck, type SrsFlashcard } from '../../utils/srs'
import { grammarSentence, matchesGrammarAnswer } from '../../utils/grammarExercise'
import { AlignedBilingualPair } from '../AlignedBilingualText'
import { EnglishLineWithControls, SpeakButton } from '../AudioTranslateControls'
import { FlashcardFeedback } from './FlashcardFeedback'

interface Block4ReviewProps {
  lesson: DayLesson
  lessonById: Map<number, DayLesson>
  progress: DayProgressRecord
  flashcardReviews: FlashcardReviewRecord[]
  tts: SpeechSynthesisController
  aiConfig: AiRuntimeConfig
  onOpenAiSettings: () => void
  survivalFlashcardsOnly?: boolean
}

export function Block4Review({
  lesson,
  lessonById,
  progress,
  flashcardReviews,
  tts,
  aiConfig,
  onOpenAiSettings,
  survivalFlashcardsOnly = false,
}: Block4ReviewProps) {
  const providerLabel = modelLabel(aiConfig.text)
  const fullDeck = useMemo(() => buildSrsDeck(lesson.dayId, lessonById), [lesson.dayId, lessonById])

  const [onlyNeedsReview, setOnlyNeedsReview] = useState(false)
  const [cardIndex, setCardIndex] = useState(0)
  const [flippedCardId, setFlippedCardId] = useState<string>()
  const recorder = useAudioRecorder()
  const [recordingCard, setRecordingCard] = useState<SrsFlashcard>()
  const [recordingStatus, setRecordingStatus] = useState<string>()
  const [cardWriting, setCardWriting] = useState<Record<string, { answer: string; savedRevision?: number }>>({})
  const [attemptError, setAttemptError] = useState<{ id: string; message: string }>()
  const recordingBusy = Boolean(recordingStatus) || recorder.isRecording

  // Extra AI Practice State
  const [generatingExtra, setGeneratingExtra] = useState(false)
  const extraPractice = progress.extra
  const [extraError, setExtraError] = useState<string | null>(null)
  const [extraQuizSelected, setExtraQuizSelected] = useState<Record<number, string>>({})

  const reviewById = useMemo(() => {
    const map = new Map<string, FlashcardReviewRecord>()
    for (const r of flashcardReviews) {
      map.set(r.id, r)
    }
    return map
  }, [flashcardReviews])

  const activeDeck = useMemo(() => {
    if (!onlyNeedsReview) return fullDeck
    const pending = fullDeck.filter((c) => reviewById.get(c.id)?.status !== 'remembered')
    return pending.length > 0 ? pending : fullDeck
  }, [fullDeck, onlyNeedsReview, reviewById])

  const safeIndex = activeDeck.length > 0 ? Math.min(cardIndex, activeDeck.length - 1) : 0
  const currentCard = (recordingBusy && recordingCard) || activeDeck[safeIndex]
  const isFlipped = currentCard && flippedCardId === currentCard.id
  const cardId = currentCard?.id
  const storedAttempt = useLiveQuery(() => (cardId ? db.flashcardAttempts.get(cardId) : undefined), [cardId])
  const attempt = storedAttempt?.id === cardId ? storedAttempt : undefined
  const responseAudio = attempt?.audio
  const draft = cardId ? cardWriting[cardId] : undefined
  const savedWriting = attempt?.written
  const writtenAnswer =
    draft && (savedWriting?.revision ?? 0) < (draft.savedRevision ?? Infinity)
      ? draft.answer
      : (savedWriting?.answer ?? '')

  const rememberedCount = fullDeck.filter((c) => reviewById.get(c.id)?.status === 'remembered').length
  const reviewMoreCount = fullDeck.filter((c) => reviewById.get(c.id)?.status === 'review_more').length

  const goToCard = (nextIdx: number) => {
    if (activeDeck.length === 0) return
    tts.stop()
    const wrapped = (nextIdx + activeDeck.length) % activeDeck.length
    setCardIndex(wrapped)
    setFlippedCardId(undefined)
  }

  const flipCard = () => {
    if (!currentCard || recordingBusy) return
    if (isFlipped) tts.stop()
    setFlippedCardId(isFlipped ? undefined : currentCard.id)
  }

  const saveWrittenAnswer = (id: string, answer: string) => {
    const next = { answer }
    setCardWriting((drafts) => ({ ...drafts, [id]: next }))
    setAttemptError(undefined)
    void updateFlashcardAttempt(id, (current) => ({
      ...current,
      written: {
        answer,
        revision: (current.written?.revision ?? 0) + 1,
        feedback: current.written?.answer.trim() === answer.trim() ? current.written.feedback : undefined,
      },
    }))
      .then((saved) => {
        setCardWriting((drafts) =>
          drafts[id] === next ? { ...drafts, [id]: { ...next, savedRevision: saved?.written?.revision } } : drafts,
        )
      })
      .catch(() => {
        setAttemptError({ id, message: 'No se pudo guardar la traducción en este navegador.' })
      })
  }

  const toggleRecording = async () => {
    if (!currentCard || isFlipped || recordingStatus) return
    const card = currentCard
    setAttemptError(undefined)
    setRecordingStatus(recorder.isRecording ? 'Preparando el audio…' : 'Preparando el micrófono…')
    try {
      if (recorder.isRecording) {
        const result = await recorder.stopRecording()
        if (result) {
          const audio = { recordingId: crypto.randomUUID(), blob: result.blob }
          await updateFlashcardAttempt(card.id, (current) => ({ ...current, audio }))
        }
      } else {
        tts.stop()
        setRecordingCard(card)
        await recorder.startRecording()
      }
    } catch {
      setAttemptError({ id: card.id, message: 'No se pudo guardar la grabación en este navegador.' })
    } finally {
      setRecordingStatus(undefined)
    }
  }

  const handleRateCard = async (status: FlashcardRating) => {
    if (!currentCard) return
    await saveFlashcardReview({
      dayId: lesson.dayId,
      sourceDayId: currentCard.sourceDayId,
      phraseIndex: currentCard.phraseIndex,
      status,
    })
    goToCard(safeIndex + 1)
  }

  // Grammar Exercise Handlers
  const exercise = lesson.grammar.exercise
  const grammarOptions = exercise.type === 'choice' ? exercise.options : undefined
  const completedExerciseSentence = grammarSentence(exercise, true)
  const [grammarInput, setGrammarInput] = useState(progress.grammarAnswer)
  const [checkingGrammarAi, setCheckingGrammarAi] = useState(false)
  const [grammarError, setGrammarError] = useState<string | null>(null)
  const grammarSource = grammarInput.trim()
  const grammarAi = progress.grammarAi?.source === grammarSource ? progress.grammarAi : undefined
  const grammarChecked =
    Boolean(grammarAi) || (progress.grammarAnswer === grammarInput && progress.grammarChecked)
  const grammarCorrect = grammarAi?.correct ?? matchesGrammarAnswer(exercise, grammarInput)

  const saveGrammarInput = (answer: string, checked: boolean) => {
    setGrammarInput(answer)
    setGrammarError(null)
    void updateDayProgress(lesson.dayId, (current) => {
      const savedAi = current.grammarAi?.source === answer.trim() ? current.grammarAi : undefined
      return {
        ...current,
        grammarAnswer: answer,
        grammarChecked: checked || Boolean(savedAi),
        grammarCorrect: savedAi?.correct ?? (checked && matchesGrammarAnswer(exercise, answer)),
        grammarAi: savedAi,
      }
    }).catch(() => setGrammarError('No se pudo guardar la respuesta. Inténtalo de nuevo.'))
  }

  const handleCheckGrammarAi = async () => {
    if (!grammarSource || grammarAi || checkingGrammarAi) return
    if (!aiConfig.text) {
      onOpenAiSettings()
      return
    }
    setCheckingGrammarAi(true)
    setGrammarError(null)
    try {
      await once(`grammar:${lesson.dayId}`, async () => {
        const current = await db.dayProgress.get(lesson.dayId)
        if (current?.grammarAnswer.trim() !== grammarSource)
          throw Error('La respuesta cambió. Vuelve a verificarla.')
        if (current.grammarAi?.source === grammarSource) return

        const result = await evaluateGrammarAnswer({ aiConfig, exercise, studentAnswer: grammarSource })
        await updateDayProgress(lesson.dayId, (latest) => {
          if (latest.grammarAnswer.trim() !== grammarSource)
            throw Error('La respuesta cambió. Vuelve a verificarla.')
          return {
            ...latest,
            grammarAi: { ...result, source: grammarSource },
            grammarChecked: true,
            grammarCorrect: result.correct,
          }
        })
      })
    } catch (err) {
      setGrammarError(err instanceof Error ? err.message : 'No se pudo verificar la respuesta con IA.')
    } finally {
      setCheckingGrammarAi(false)
    }
  }

  const handleGenerateExtra = async () => {
    if (extraPractice || generatingExtra) return
    if (!aiConfig.text) {
      onOpenAiSettings()
      return
    }
    setGeneratingExtra(true)
    setExtraError(null)
    setExtraQuizSelected({})
    try {
      await once(`extra:${lesson.dayId}`, async () => {
        if ((await db.dayProgress.get(lesson.dayId))?.extra) return
        const hardPhrases = fullDeck
          .filter((c) => reviewById.get(c.id)?.status === 'review_more')
          .map((c) => c.en)
        const res = await generateExtraPractice({
          aiConfig,
          lesson,
          hardPhrases,
          focusErrors: frequentErrors((await db.dayProgress.toArray()).filter((day) => lessonById.has(day.dayId)))
            .slice(0, 2)
            .map(([name]) => name),
        })
        await updateDayProgress(lesson.dayId, (p) => ({ ...p, extra: res }))
      })
    } catch (err) {
      setExtraError(err instanceof Error ? err.message : 'No se pudo generar la práctica extra.')
    } finally {
      setGeneratingExtra(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Spaced Repetition Flashcards (N, N-1, N-3, N-7) */}
      <section className="space-y-4 rounded-2xl border border-line bg-surface p-5 sm:p-6">
        <div className="flex flex-col gap-3 border-b border-line pb-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <Layers strokeWidth={1.75} className="h-4 w-4 text-accent" />
              <h3 className="font-brand text-base font-bold tracking-[-0.02em] text-ink">
                1. Tarjetas de repaso
              </h3>
            </div>
            <p className="mt-0.5 text-xs text-muted">
              Traduce la frase al inglés, por escrito o en voz alta. Al voltear la tarjeta verás la
              respuesta modelo y podrás comparar tu texto o tu grabación. Tus respuestas y análisis se
              guardan en este navegador.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex h-9 items-center rounded-lg border border-success/40 bg-success/10 px-3 font-mono text-xs font-semibold tabular-nums text-success">
              Recordadas: {rememberedCount}/{fullDeck.length}
            </span>
            {reviewMoreCount > 0 && (
              <button
                type="button"
                disabled={recordingBusy}
                onClick={() => {
                  setOnlyNeedsReview((v) => !v)
                  goToCard(0)
                }}
                className={`h-9 rounded-lg border px-3 text-xs font-semibold transition-colors disabled:opacity-50 ${
                  onlyNeedsReview
                    ? 'border-warning bg-warning/20 text-warning'
                    : 'border-warning/40 bg-warning/10 text-warning hover:bg-warning/20'
                }`}
              >
                {onlyNeedsReview ? 'Ver todas' : `Solo por repasar (${reviewMoreCount})`}
              </button>
            )}
          </div>
        </div>

        {currentCard ? (
          <div className="mx-auto max-w-2xl space-y-4">
            <div className="flex items-center justify-between text-xs text-muted">
              <div className="flex items-center gap-2">
                <span className="rounded-md bg-selected px-2 py-0.5 font-mono text-xs font-semibold text-selected-ink">
                  {currentCard.intervalTag}
                </span>
                <span className="font-mono text-xs text-muted">{currentCard.sourceLabel}</span>
              </div>
              <span className="font-mono text-xs tabular-nums">
                Tarjeta {safeIndex + 1} / {activeDeck.length}
              </span>
            </div>

            <div
              className={`space-y-4 rounded-2xl border p-4 sm:p-6 ${
                isFlipped ? 'border-primary bg-selected' : 'border-line-strong bg-raised'
              }`}
            >
              {!isFlipped ? (
                <>
                  <div className="flex min-h-[128px] flex-col items-center justify-center p-2 text-center">
                    <span className="rounded-full border border-line bg-surface px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-muted">
                      Traduce al inglés
                    </span>
                    <span className="font-brand mt-4 text-lg font-bold tracking-[-0.02em] text-ink sm:text-xl">
                      {currentCard.es}
                    </span>
                  </div>
                  <div className="flex flex-col items-center gap-2 border-t border-line pt-4 text-center">
                    {recorder.isSupported ? (
                      <button
                        type="button"
                        onClick={toggleRecording}
                        disabled={Boolean(recordingStatus)}
                        className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold text-on-primary disabled:opacity-65 ${
                          recorder.isRecording
                            ? 'bg-danger hover:opacity-90'
                            : 'bg-primary hover:bg-primary-hover'
                        }`}
                      >
                        {recorder.isRecording ? (
                          <Square strokeWidth={1.75} className="h-4 w-4 fill-current" />
                        ) : (
                          <Mic strokeWidth={1.75} className="h-4 w-4" />
                        )}
                        {recordingStatus ??
                          (recorder.isRecording
                            ? `Detener grabación (${recorder.elapsedSeconds}s)`
                            : responseAudio
                              ? 'Volver a grabar mi respuesta'
                              : 'Grabar mi respuesta')}
                      </button>
                    ) : (
                      <p className="text-xs text-muted">
                        No se puede grabar en este navegador. Puedes responder por escrito.
                      </p>
                    )}
                    {recorder.error && recordingCard?.id === currentCard.id && (
                      <p role="alert" className="text-xs text-danger">
                        {recorder.error}
                      </p>
                    )}
                    {responseAudio && !recordingBusy && (
                      <p role="status" className="text-xs font-medium text-success">
                        Audio listo. Voltea la tarjeta para escucharte.
                      </p>
                    )}
                  </div>
                  <div className="space-y-2 border-t border-line pt-4">
                    <label htmlFor="flashcard-answer" className="block text-sm font-semibold text-ink">
                      Escribe tu traducción en inglés
                    </label>
                    <textarea
                      id="flashcard-answer"
                      lang="en"
                      rows={2}
                      maxLength={600}
                      spellCheck={false}
                      autoCorrect="off"
                      autoCapitalize="off"
                      disabled={recordingBusy}
                      value={writtenAnswer}
                      onChange={(event) => saveWrittenAnswer(currentCard.id, event.currentTarget.value)}
                      className="w-full rounded-lg border border-line-strong bg-surface p-2 text-sm text-ink"
                    />
                  </div>
                </>
              ) : (
                <div className="flex flex-col items-center justify-center p-2 text-center">
                  <span className="rounded-full border border-primary/40 bg-surface px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-selected-ink">
                    Respuesta en inglés
                  </span>
                  <AlignedBilingualPair
                    en={currentCard.en}
                    es={currentCard.es}
                    showEs
                    surface="selected"
                    glossary={lessonById.get(currentCard.sourceDayId)?.reading.glossary}
                    enClassName="font-brand mt-3 text-lg font-bold leading-relaxed tracking-[-0.02em] text-ink sm:text-xl"
                    esClassName="mt-1.5 text-xs leading-relaxed text-muted"
                  />
                  <p className="mt-1.5 text-[11px] text-muted/80">
                    Pasa el cursor o toca cualquier palabra para ver su equivalente
                  </p>
                  <p className="mt-2 text-xs font-medium text-selected-ink">
                    Tip: {currentCard.pronunciationTip}
                  </p>
                </div>
              )}
              <FlashcardFeedback
                card={currentCard}
                revealed={isFlipped}
                writtenAnswer={writtenAnswer}
                attempt={attempt}
                level={lessonById.get(currentCard.sourceDayId)?.level ?? lesson.level}
                tts={tts}
                aiConfig={aiConfig}
                onOpenAiSettings={onOpenAiSettings}
              />
              {attemptError && attemptError.id === cardId && (
                <p role="alert" className="text-sm text-danger">
                  {attemptError.message}
                </p>
              )}
            </div>

            {/* Card Actions */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={recordingBusy}
                  onClick={() => goToCard(safeIndex - 1)}
                  className="inline-flex h-10 items-center gap-1 rounded-lg border border-line bg-surface px-3.5 text-xs font-medium text-ink transition-colors hover:border-line-strong hover:bg-surface-hover disabled:opacity-50"
                >
                  <ChevronLeft strokeWidth={1.75} className="h-4 w-4 text-icon" />
                  Anterior
                </button>
                <button
                  type="button"
                  disabled={recordingBusy}
                  onClick={() => goToCard(safeIndex + 1)}
                  className="inline-flex h-10 items-center gap-1 rounded-lg border border-line bg-surface px-3.5 text-xs font-medium text-ink transition-colors hover:border-line-strong hover:bg-surface-hover disabled:opacity-50"
                >
                  Siguiente
                  <ChevronRight strokeWidth={1.75} className="h-4 w-4 text-icon" />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  disabled={recordingBusy}
                  onClick={flipCard}
                  className={`h-10 rounded-lg px-4 text-xs font-semibold transition-colors disabled:opacity-50 ${
                    isFlipped
                      ? 'border border-line bg-surface text-ink hover:bg-surface-hover'
                      : 'bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-pressed'
                  }`}
                >
                  {isFlipped ? 'Volver a intentar' : 'Voltear tarjeta'}
                </button>
                {isFlipped && (
                  <>
                    <button
                      type="button"
                      onClick={() => handleRateCard('review_more')}
                      className="h-10 rounded-lg border border-warning/50 bg-warning/15 px-4 text-xs font-semibold text-warning transition-colors hover:bg-warning/25"
                    >
                      Repasar más tarde
                    </button>
                    <button
                      type="button"
                      onClick={() => handleRateCard('remembered')}
                      className="h-10 rounded-lg border border-success/50 bg-success/15 px-4 text-xs font-semibold text-success transition-colors hover:bg-success/25"
                    >
                      Lo recordé
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        ) : (
          <p className="text-xs text-muted">No hay tarjetas disponibles para este día.</p>
        )}
      </section>

      {/* Micro-Grammar Capsule & Extra AI Practice */}
      {!survivalFlashcardsOnly && (
        <>
          <section className="space-y-4 rounded-2xl border border-line bg-surface p-5 sm:p-6">
            <div className="flex items-center gap-2.5 border-b border-line pb-3">
              <CheckCircle2 strokeWidth={1.75} className="h-5 w-5 text-success" />
              <div>
                <h3 className="font-brand text-base font-bold tracking-[-0.02em] text-ink">
                  2. Cápsula de Micro-Gramática: {lesson.grammar.title}
                </h3>
                <p className="text-xs text-muted">
                  1 regla puntual extraída de la lectura de hoy + 3 ejemplos + práctica rápida.
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-ink">{lesson.grammar.explanationEs}</p>

            {/* 3 Examples with Native Audio + Toggleable Translation */}
            <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
              {lesson.grammar.examples.map((ex, i) => (
                <div key={i} className="rounded-xl border border-line bg-raised/60 p-4">
                  <EnglishLineWithControls
                    en={ex.en}
                    es={ex.es}
                    tts={tts}
                    ttsId={`gram-${lesson.dayId}-${i}`}
                    glossary={lesson.reading.glossary}
                    textClassName="text-xs font-semibold text-ink"
                    compact
                  />
                </div>
              ))}
            </div>

            {/* Interactive Mini-Exercise with Native Audio + Toggleable Translation */}
            <div className="space-y-3 rounded-xl border border-line bg-raised p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                Mini Ejercicio Interactivo
              </p>

              <EnglishLineWithControls
                en={exercise.prompt}
                speechText={grammarSentence(exercise, false)}
                es={exercise.promptEs}
                tts={tts}
                ttsId={`gram-ex-prompt-${lesson.dayId}`}
                glossary={lesson.reading.glossary}
                textClassName="text-sm font-medium text-ink"
              />

              {grammarOptions && (
                <div className="flex flex-wrap gap-2">
                  {grammarOptions.map((opt) => {
                    const selected = grammarInput === opt
                    let btnStyle =
                      'border-line bg-surface text-ink hover:border-line-strong hover:bg-surface-hover'
                    if (grammarChecked && selected) {
                      btnStyle = grammarCorrect
                        ? 'border-success bg-success/15 text-success'
                        : 'border-danger bg-danger/15 text-danger'
                    } else if (grammarChecked && !grammarCorrect && matchesGrammarAnswer(exercise, opt)) {
                      btnStyle = 'border-success/50 bg-success/10 text-success'
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={checkingGrammarAi}
                        onClick={() => saveGrammarInput(opt, true)}
                        className={`h-10 rounded-lg border px-4 text-xs font-semibold transition-colors disabled:opacity-60 ${btnStyle}`}
                      >
                        {opt}
                      </button>
                    )
                  })}
                </div>
              )}
              <div className="flex flex-col gap-2 sm:flex-row">
                {!grammarOptions && (
                  <input
                    type="text"
                    value={grammarInput}
                    aria-label={exercise.prompt}
                    disabled={checkingGrammarAi}
                    onChange={(e) => saveGrammarInput(e.target.value, false)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && grammarSource) saveGrammarInput(grammarInput, true)
                    }}
                    placeholder="Escribe lo que falta o la frase completa..."
                    className="h-10 min-w-0 flex-1 rounded-lg border border-line bg-surface px-3 text-xs text-ink placeholder:text-disabled focus:border-focus focus:outline-none"
                  />
                )}
                <div className="flex flex-wrap gap-2">
                  {!grammarOptions && (
                    <button
                      type="button"
                      disabled={!grammarSource || checkingGrammarAi}
                      onClick={() => saveGrammarInput(grammarInput, true)}
                      className="h-10 rounded-lg border border-line bg-surface px-4 text-xs font-semibold text-ink transition-colors hover:bg-surface-hover disabled:opacity-50"
                    >
                      Verificar local
                    </button>
                  )}
                  <button
                    type="button"
                    disabled={!grammarSource || checkingGrammarAi || Boolean(grammarAi)}
                    onClick={handleCheckGrammarAi}
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-ai-border bg-ai-surface px-4 text-xs font-semibold text-ai transition-colors hover:bg-surface-hover disabled:opacity-50"
                  >
                    {checkingGrammarAi ? (
                      <Loader2 strokeWidth={1.75} className="h-4 w-4 animate-spin" />
                    ) : (
                      <Sparkles strokeWidth={1.75} className="h-4 w-4" />
                    )}
                    {checkingGrammarAi ? 'Verificando…' : grammarAi ? 'IA guardada' : 'Verificar con IA'}
                  </button>
                </div>
              </div>
              {grammarError && (
                <p role="alert" className="text-xs text-danger">
                  {grammarError}
                </p>
              )}

              {grammarChecked && (
                <div
                  role="status"
                  className={`flex items-start justify-between gap-2 rounded-lg border px-3.5 py-3 text-xs ${
                    grammarCorrect
                      ? 'border-success/40 bg-success/10 text-ink'
                      : 'border-danger/40 bg-danger/10 text-ink'
                  }`}
                >
                  <div className="flex items-start gap-2">
                    {grammarCorrect ? (
                      <CheckCircle2 strokeWidth={1.75} className="mt-0.5 h-4 w-4 shrink-0 text-success" />
                    ) : (
                      <XCircle strokeWidth={1.75} className="mt-0.5 h-4 w-4 shrink-0 text-danger" />
                    )}
                    <div>
                      <p className={`font-semibold ${grammarCorrect ? 'text-success' : 'text-danger'}`}>
                        {grammarCorrect ? '¡Correcto!' : `Respuesta de referencia: "${exercise.answer}"`}
                      </p>
                      {grammarAi ? (
                        <ModelCredit by={grammarAi.verifiedBy} />
                      ) : (
                        <p className="text-[11px] text-muted">Verificación local</p>
                      )}
                      <p className="mt-0.5">{completedExerciseSentence}</p>
                      <p className="mt-0.5 text-muted">
                        {grammarAi?.feedbackEs ?? exercise.feedbackEs.replace(/^¡[^!]+!\s*/, '')}
                      </p>
                    </div>
                  </div>
                  <SpeakButton
                    text={completedExerciseSentence}
                    tts={tts}
                    ttsId={`gram-ex-complete-${lesson.dayId}`}
                    label="Escuchar completa"
                    compact
                  />
                </div>
              )}
            </div>
          </section>

          {/* Section 3: Optional AI Extra Practice (Strictly Glacier AI tokens) */}
          <section className="space-y-4 rounded-2xl border border-ai-border bg-ai-surface p-5 sm:p-6">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <Sparkles strokeWidth={1.75} className="h-5 w-5 text-ai" />
                  <h3 className="font-brand text-base font-bold tracking-[-0.02em] text-ink">
                    3. Práctica extra con IA {extraPractice ? '' : `(${providerLabel})`}
                  </h3>
                </div>
                <p className="mt-0.5 text-xs text-muted">
                  Genera un mini-diálogo nuevo y un quiz usando el tema de hoy
                  {reviewMoreCount > 0
                    ? ` y tus ${reviewMoreCount} flashcards marcadas como "Repasar más tarde".`
                    : ' para reforzar tu retención.'}
                </p>
              </div>

              <button
                type="button"
                disabled={generatingExtra || !!extraPractice}
                onClick={handleGenerateExtra}
                className="inline-flex h-10 shrink-0 items-center gap-2 rounded-lg border border-ai-border bg-surface px-4 text-xs font-semibold text-ai transition-colors hover:border-ai/60 hover:bg-surface-hover disabled:cursor-not-allowed disabled:opacity-50"
              >
                {generatingExtra ? (
                  <Loader2 strokeWidth={1.75} className="h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles strokeWidth={1.75} className="h-4 w-4" />
                )}
                {generatingExtra
                  ? 'Generando...'
                  : extraPractice
                    ? 'Práctica guardada'
                    : 'Generar diálogo y quiz extra'}
              </button>
            </div>

            {extraError && (
              <p className="rounded-lg border border-danger/40 bg-danger/10 px-3.5 py-2.5 text-xs text-danger">
                {extraError}
              </p>
            )}

            {extraPractice && (
              <div className="space-y-4 pt-1">
                <ModelCredit by={extraPractice.verifiedBy} generated />
                <div className="rounded-xl border border-line bg-surface p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-ai">
                      Mini-diálogo: {extraPractice.scenarioTitleEs}
                    </p>
                    <SpeakButton
                      text={extraPractice.miniDialogue.map((l) => l.en).join('. ')}
                      tts={tts}
                      ttsId={`extra-dlg-all-${lesson.dayId}`}
                      label="Escuchar diálogo completo"
                      compact
                    />
                  </div>
                  <div className="mt-3 space-y-2">
                    {extraPractice.miniDialogue.map((line, i) => (
                      <div key={i} className="rounded-lg border border-line bg-raised/60 p-3">
                        <EnglishLineWithControls
                          en={line.en}
                          es={line.es}
                          tts={tts}
                          ttsId={`extra-dlg-${lesson.dayId}-${i}`}
                          prefix={`${line.speaker}:`}
                          glossary={lesson.reading.glossary}
                          textClassName="text-xs text-ink"
                          compact
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {extraPractice.quickQuiz.map((q, qIdx) => {
                    const picked = extraQuizSelected[qIdx]
                    const isCorrect =
                      picked !== undefined && picked.trim().toLowerCase() === q.answer.trim().toLowerCase()
                    return (
                      <div
                        key={qIdx}
                        className="space-y-2.5 rounded-xl border border-line bg-surface p-4 text-xs"
                      >
                        <EnglishLineWithControls
                          en={q.question}
                          es={q.questionEs || q.explanationEs}
                          tts={tts}
                          ttsId={`extra-quiz-${lesson.dayId}-${qIdx}`}
                          prefix={`Quiz ${qIdx + 1}:`}
                          glossary={lesson.reading.glossary}
                          textClassName="text-xs font-medium text-ink"
                          compact
                        />
                        <div className="flex flex-wrap gap-2">
                          {q.options.map((opt) => {
                            const selected = picked === opt
                            const rightOpt = opt.trim().toLowerCase() === q.answer.trim().toLowerCase()
                            let cls =
                              'border-line bg-raised text-ink hover:border-line-strong hover:bg-surface-hover'
                            if (picked !== undefined && selected) {
                              cls = isCorrect
                                ? 'border-success bg-success/15 text-success'
                                : 'border-danger bg-danger/15 text-danger'
                            } else if (picked !== undefined && rightOpt) {
                              cls = 'border-success/50 bg-success/10 text-success'
                            }
                            return (
                              <button
                                key={opt}
                                type="button"
                                onClick={() => setExtraQuizSelected((prev) => ({ ...prev, [qIdx]: opt }))}
                                className={`h-9 rounded-lg border px-3 text-xs font-semibold transition-colors ${cls}`}
                              >
                                {opt}
                              </button>
                            )
                          })}
                        </div>
                        {picked !== undefined && (
                          <p className={`text-xs ${isCorrect ? 'text-success' : 'text-warning'}`}>
                            {q.explanationEs}
                          </p>
                        )}
                      </div>
                    )
                  })}
                </div>

                <div className="rounded-xl border border-success/40 bg-success/10 p-4 text-xs">
                  <p className="mb-1.5 font-semibold text-success">Pregunta oral bonus (30s):</p>
                  <EnglishLineWithControls
                    en={extraPractice.bonusSpeakingPromptEn}
                    es={extraPractice.bonusSpeakingPromptEs}
                    tts={tts}
                    ttsId={`extra-bonus-${lesson.dayId}`}
                    glossary={lesson.reading.glossary}
                    textClassName="text-xs font-medium text-ink"
                    compact
                  />
                </div>
              </div>
            )}
          </section>
        </>
      )}
    </div>
  )
}
