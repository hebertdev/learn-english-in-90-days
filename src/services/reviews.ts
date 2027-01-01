import { db, updateDayProgress, updateFlashcardAttempt } from '../db/database'
import type { DayLesson, DayProgressRecord, AudioRecordingRecord, FlashcardAttemptRecord } from '../types/curriculum'
import type { SrsFlashcard } from '../utils/srs'
import {
  evaluateFlashcardTranslation,
  evaluateShadowingAudio,
  evaluateSingleComprehensionQuestion,
  evaluateWrittenOutput,
  type AiRuntimeConfig,
  type WrittenItemAiFeedback,
} from './aiService'

// Keep a single correction per exercise. Older backups used separate individual and group results.
export function corrections(day: DayProgressRecord) {
  const items: NonNullable<DayProgressRecord['feedback']> = {}
  for (const item of day.written?.comprehensionFeedback ?? []) items[`${day.dayId}:${item.id}`] = item
  for (const item of day.written?.personalizationFeedback ?? []) items[`personal:${item.id}`] = item
  Object.assign(items, day.feedback)
  for (const [key, item] of Object.entries(items)) {
    if (item.source !== undefined) continue
    const answers = key.startsWith('personal:') ? day.personalizationAnswers : day.comprehensionAnswers
    items[key] = { ...item, source: (answers[key.slice(key.indexOf(':') + 1)] ?? '').trim() }
  }
  return items
}

export function pending(
  lesson: DayLesson,
  day: DayProgressRecord,
  answers = day.comprehensionAnswers,
  personal = day.personalizationAnswers,
) {
  const items = corrections(day)
  const comprehension = lesson.comprehension.filter(
    ({ id }) => answers[id]?.trim() && items[`${day.dayId}:${id}`]?.source !== answers[id].trim(),
  )
  const personalization = lesson.personalization.filter(
    ({ id }) => personal[id]?.trim() && items[`personal:${id}`]?.source !== personal[id].trim(),
  )
  return { items, comprehension, personalization }
}

// Recheck IndexedDB inside the lock so a second tab can reuse the first tab's result.
export async function once(key: string, run: () => Promise<void>) {
  if (navigator.locks) await navigator.locks.request(`devenglish:${key}`, run)
  else await run()
}

export function reviewAudio(rec: AudioRecordingRecord, run: () => Promise<void>) {
  return once(`audio:${rec.id}`, async () => {
    const current = await db.audioRecordings.get(rec.id)
    if (current?.createdAt === rec.createdAt && !current.feedback) await run()
  })
}

export function reviewFlashcardTranslation(card: SrsFlashcard, answer: string, aiConfig: AiRuntimeConfig) {
  return once(`flashcard-writing:${card.id}`, async () => {
    const written = (await db.flashcardAttempts.get(card.id))?.written
    if (written?.answer.trim() !== answer) throw Error('La traducción cambió o no se guardó. Inténtalo de nuevo.')
    if (written.feedback) return

    const feedback = await evaluateFlashcardTranslation({
      aiConfig,
      spanish: card.es,
      reference: card.en,
      studentAnswer: answer,
    })
    await updateFlashcardAttempt(card.id, (current) =>
      current.written?.answer.trim() === answer
        ? { ...current, written: { ...current.written, feedback } }
        : undefined,
    )
  })
}

export function reviewFlashcardAudio(
  card: SrsFlashcard,
  audio: NonNullable<FlashcardAttemptRecord['audio']>,
  aiConfig: AiRuntimeConfig,
  level: string,
) {
  return once(`flashcard-audio:${card.id}`, async () => {
    const saved = (await db.flashcardAttempts.get(card.id))?.audio
    if (saved?.recordingId !== audio.recordingId) throw Error('La grabación cambió. Vuelve a analizarla.')
    if (saved.feedback) return

    const feedback = await evaluateShadowingAudio({
      aiConfig,
      audioBlob: audio.blob,
      expectedPhrase: card.en,
      translationPrompt: card.es,
      level,
    })
    await updateFlashcardAttempt(card.id, (current) =>
      current.audio?.recordingId === audio.recordingId
        ? { ...current, audio: { ...current.audio, feedback } }
        : undefined,
    )
  })
}

export function reviewAnswers(
  lesson: DayLesson,
  aiConfig: AiRuntimeConfig,
  scope: 'personalization' | 'comprehension',
  questionId?: string,
) {
  return once(`written:${lesson.dayId}`, async () => {
    const day = await db.dayProgress.get(lesson.dayId)
    if (!day) return
    const todo = pending(lesson, day)
    const comprehension =
      scope === 'comprehension' ? todo.comprehension.filter((q) => !questionId || q.id === questionId) : []
    const personalization =
      scope === 'personalization'
        ? todo.personalization.filter((p) => !questionId || p.id === questionId)
        : []
    if (!comprehension.length && !personalization.length) return
    const result =
      questionId && scope === 'comprehension'
        ? {
            comprehensionFeedback: [
              {
                ...(await evaluateSingleComprehensionQuestion({
                  aiConfig,
                  lesson,
                  question: comprehension[0],
                  studentAnswer: day.comprehensionAnswers[questionId],
                })),
                id: questionId,
              },
            ],
            personalizationFeedback: [],
            overallFeedbackEs: '',
            verifiedBy: undefined,
          }
        : await evaluateWrittenOutput({
            aiConfig,
            lesson: { ...lesson, comprehension, personalization },
            scope,
            comprehensionAnswers: day.comprehensionAnswers,
            personalizationAnswers: day.personalizationAnswers,
          })
    let saved = 0
    await updateDayProgress(day.dayId, (current) => {
      const feedback = corrections(current)
      const errorCounts = { ...current.errorCounts }
      const merge = (list: { id: string }[], results: WrittenItemAiFeedback[], personal: boolean) => {
        const field = personal ? 'personalizationAnswers' : 'comprehensionAnswers'
        for (const { id } of list) {
          const item = results.find((r) => r.id === id)
          const source = day[field][id].trim()
          if (!item || current[field][id]?.trim() !== source) continue
          feedback[personal ? `personal:${id}` : `${day.dayId}:${id}`] = { ...item, source }
          for (const category of item.rubric?.errors ?? [])
            errorCounts[category] = (errorCounts[category] ?? 0) + 1
          saved++
        }
      }
      merge(comprehension, result.comprehensionFeedback, false)
      merge(personalization, result.personalizationFeedback, true)
      const complete = saved === comprehension.length + personalization.length
      return {
        ...current,
        feedback,
        errorCounts,
        written: undefined,
        reviewSummaryBy:
          complete && scope === 'personalization' && !questionId
            ? result.verifiedBy
            : current.reviewSummaryBy,
        reviewSummary:
          complete && scope === 'personalization' && !questionId
            ? result.overallFeedbackEs
            : (current.reviewSummary ?? current.written?.overallFeedbackEs),
      }
    })
    if (saved !== comprehension.length + personalization.length)
      throw Error('Quedan respuestas pendientes. Solo se volverán a enviar esas respuestas.')
  })
}
