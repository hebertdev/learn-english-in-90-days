import { useState } from 'react'
import { Loader2, Sparkles, Volume2 } from 'lucide-react'
import type { SpeechSynthesisController } from '../../hooks/useSpeechSynthesis'
import type { AiRuntimeConfig } from '../../services/aiService'
import { reviewFlashcardAudio, reviewFlashcardTranslation } from '../../services/reviews'
import type { FlashcardAttemptRecord } from '../../types/curriculum'
import { checkFlashcardAnswer } from '../../utils/flashcardAnswer'
import type { SrsFlashcard } from '../../utils/srs'
import { AudioBlobPlayer } from '../AudioBlobPlayer'
import { ModelCredit } from '../ModelCredit'

type CardReview<Source> = {
  source: Source
  pending?: boolean
  error?: string
}

function useCardReview<Source>(cardId: string, source: Source) {
  const [reviews, setReviews] = useState<Record<string, CardReview<Source>>>({})
  const previous = reviews[cardId]
  const current = previous?.source === source ? previous : undefined

  const run = async (review: () => Promise<void>, fallbackError: string) => {
    if (previous?.pending) return
    const attempt = { source, pending: true }
    setReviews((items) => ({ ...items, [cardId]: attempt }))
    let outcome: CardReview<Source> = { source }
    try {
      await review()
    } catch (error) {
      outcome = { source, error: error instanceof Error ? error.message : fallbackError }
    }
    setReviews((items) => (items[cardId] === attempt ? { ...items, [cardId]: outcome } : items))
  }
  return { ...current, pending: previous?.pending, run }
}

function ScoreBar({ label, score }: { label: string; score: number }) {
  const [fillColor, textColor] =
    score >= 80
      ? ['bg-success', 'text-success']
      : score >= 60
        ? ['bg-warning', 'text-warning']
        : ['bg-danger', 'text-danger']

  return (
    <div className="space-y-1.5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-2 text-xs font-semibold">
        <span>{label}</span>
        <span className={`font-mono tabular-nums ${textColor}`}>{score}%</span>
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={score}
        className="h-2 overflow-hidden rounded-full bg-raised"
      >
        <div className={`h-full rounded-full ${fillColor}`} style={{ width: `${score}%` }} />
      </div>
    </div>
  )
}

function ReviewButton({
  label,
  pending,
  onClick,
}: {
  label: string
  pending?: boolean
  onClick: () => void
}) {
  return (
    <button
      type="button"
      disabled={pending}
      onClick={onClick}
      className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-ai-border bg-ai-surface px-3 py-2 text-xs font-semibold text-ai hover:bg-surface-hover disabled:opacity-60"
    >
      {pending ? <Loader2 size={15} className="animate-spin" /> : <Sparkles size={15} />}
      {pending ? 'Analizando…' : label}
    </button>
  )
}

export function FlashcardFeedback({
  card,
  revealed,
  writtenAnswer,
  attempt,
  level,
  tts,
  aiConfig,
  onOpenAiSettings,
}: {
  card: SrsFlashcard
  revealed: boolean
  writtenAnswer: string
  attempt?: FlashcardAttemptRecord
  level: string
  tts: SpeechSynthesisController
  aiConfig: AiRuntimeConfig
  onOpenAiSettings: () => void
}) {
  const answer = writtenAnswer.trim()
  const audio = attempt?.audio
  const writtenReview = useCardReview(card.id, answer)
  const voiceReview = useCardReview(card.id, audio?.recordingId)
  if (!revealed) return null

  const check = answer ? checkFlashcardAnswer(answer, card.en) : null
  const verifyTranslation = () => {
    if (!aiConfig.text) return onOpenAiSettings()
    void writtenReview.run(
      () => reviewFlashcardTranslation(card, answer, aiConfig),
      'No se pudo verificar la traducción. Inténtalo de nuevo.',
    )
  }
  const analyzeAudio = () => {
    if (!audio?.blob.size) return
    if (!aiConfig.voice) return onOpenAiSettings()
    void voiceReview.run(
      () => reviewFlashcardAudio(card, audio, aiConfig, level),
      'No se pudo analizar el audio. Inténtalo de nuevo.',
    )
  }
  const translation = attempt?.written?.answer.trim() === answer ? attempt.written.feedback : undefined
  const speech = audio?.feedback

  return (
    <div className="space-y-3 border-t border-primary/25 pt-4 text-center">
      {check && (
        <div className="space-y-3 rounded-lg border border-line bg-surface p-3 text-left text-sm text-ink">
          <p className="text-xs font-semibold text-selected-ink">Tu traducción escrita</p>
          <p lang="en" className="break-words">
            {writtenAnswer}
          </p>
          <ScoreBar label="Coincidencia con el modelo" score={check.score} />
          <p className="text-xs text-muted">
            {check.wordsMatch
              ? check.tips.length
                ? 'Las palabras coinciden. Revisa estos detalles:'
                : 'Tu traducción coincide con el modelo.'
              : 'Hay diferencias con el modelo. Tu traducción puede ser válida aunque no coincida palabra por palabra.'}
          </p>
          {check.tips.length > 0 && (
            <ul className="list-disc space-y-1 break-words pl-5 text-xs">
              {check.tips.map((tip, i) => (
                <li key={i}>{tip}</li>
              ))}
            </ul>
          )}
          <div className="border-t border-line pt-3">
            {!translation && (
              <ReviewButton
                label="Verificar traducción con IA"
                pending={writtenReview.pending}
                onClick={verifyTranslation}
              />
            )}
            {writtenReview.error && (
              <p role="alert" className="mt-2 break-words text-xs text-danger">
                {writtenReview.error}
              </p>
            )}
            <div aria-live="polite">
              {translation && (
                <div className="space-y-1.5 break-words text-xs">
                  <p className="font-semibold text-ai">
                    {translation.correct
                      ? 'La IA considera válida tu traducción'
                      : 'La IA sugiere revisar tu traducción'}
                  </p>
                  <p>{translation.feedbackEs}</p>
                  {translation.suggestedEn && (
                    <p lang="en" className="font-medium">
                      {translation.suggestedEn}
                    </p>
                  )}
                  <ModelCredit by={translation.verifiedBy} />
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {audio && (
        <div
          role="group"
          aria-label="Tu respuesta grabada"
          className="space-y-3 rounded-lg border border-line bg-surface p-3 text-left text-sm text-ink"
        >
          <p className="text-xs font-semibold text-selected-ink">Tu respuesta grabada</p>
          <AudioBlobPlayer blob={audio.blob} />
          {!speech && audio.blob.size > 0 && (
            <ReviewButton
              label="Analizar audio con IA"
              pending={voiceReview.pending}
              onClick={analyzeAudio}
            />
          )}
          {voiceReview.error && (
            <p role="alert" className="break-words text-xs text-danger">
              {voiceReview.error}
            </p>
          )}
          <div aria-live="polite">
            {speech && (
              <div className="space-y-2 break-words border-t border-line pt-3 text-xs">
                {speech.heardText.trim() ? (
                  <>
                    <ScoreBar
                      label="Claridad al hablar · estimación de IA"
                      score={Math.round(speech.score)}
                    />
                    <p>
                      Lo que entendió la IA:{' '}
                      <span lang="en" className="font-medium">
                        {speech.heardText}
                      </span>
                    </p>
                    <p>{speech.strengthsEs}</p>
                    {speech.pronunciationIssues.length > 0 && (
                      <ul className="list-disc space-y-1 pl-5">
                        {speech.pronunciationIssues.map((issue, i) => (
                          <li key={i}>
                            <strong lang="en">{issue.word}</strong>: {issue.issueEs} {issue.tipEs}
                          </li>
                        ))}
                      </ul>
                    )}
                  </>
                ) : (
                  <p>
                    La IA no pudo distinguir palabras con claridad. Vuelve a grabar para obtener una
                    estimación.
                  </p>
                )}
                <ModelCredit by={speech.verifiedBy} />
              </div>
            )}
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => tts.speak(card.en, `srs-${card.id}`)}
        className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-primary px-4 py-2 text-xs font-semibold text-on-primary transition-colors hover:bg-primary-hover active:bg-primary-pressed"
      >
        <Volume2 strokeWidth={1.75} className="h-4 w-4" />
        Escuchar pronunciación
      </button>
    </div>
  )
}
