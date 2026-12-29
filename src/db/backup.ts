import { z } from 'zod'
import { schemas } from '../services/feedback'
import type { BackupPayload } from '../types/curriculum'

export const safeKeys = ['textModel', 'voiceModel', 'startDate', 'theme', 'speechRate', 'speechVoice']
const text = z.string()
const dayId = z.int().min(0).max(90)
const timestamp = z.int().nonnegative()
const answers = z.record(text, text)
const feedback = z.object({
  id: text,
  isGood: z.boolean(),
  feedbackEs: text,
  improvedEn: text,
  improvedEs: text,
  source: text.optional(),
  verifiedBy: text.optional(),
  rubric: z
    .object({ score: z.number(), errors: z.array(text), tipEs: text, points: z.array(z.number()) })
    .optional(),
  improvedPairs: z.array(z.tuple([text, text])).optional(),
  extraIdeas: z
    .array(z.object({ en: text, es: text, pairs: z.array(z.tuple([text, text])).optional() }))
    .optional(),
})
const day = z.object({
  dayId,
  mode: z.enum(['normal', 'survival']),
  updatedAt: timestamp,
  completedAt: timestamp.optional(),
  blocksCompleted: z.object({
    block1: z.boolean(),
    block2: z.boolean(),
    block3: z.boolean(),
    block4: z.boolean(),
  }),
  survivalBlocksCompleted: z.object({ reading: z.boolean(), flashcards: z.boolean(), speaking: z.boolean() }),
  comprehensionAnswers: answers,
  personalizationAnswers: answers,
  grammarAnswer: text,
  grammarChecked: z.boolean(),
  grammarCorrect: z.boolean(),
  grammarAi: z
    .object({ source: text, correct: z.boolean(), feedbackEs: text, verifiedBy: text.optional() })
    .optional(),
  written: z
    .object({
      overallFeedbackEs: text,
      comprehensionFeedback: z.array(feedback),
      personalizationFeedback: z.array(feedback),
      verifiedBy: text.optional(),
    })
    .optional(),
  feedback: z.record(text, feedback).optional(),
  errorCounts: z.record(text, z.int().nonnegative()).optional(),
  reviewSummary: text.optional(),
  reviewSummaryBy: text.optional(),
  extra: schemas.extra.optional(),
  conversation: z
    .array(z.object({ question: text, answer: text, note: text, verifiedBy: text.optional() }))
    .optional(),
})
const review = z
  .object({
    id: text,
    dayId,
    sourceDayId: dayId,
    phraseIndex: z.int().nonnegative(),
    status: z.enum(['remembered', 'review_more']),
    reviewCount: z.int().positive(),
    updatedAt: timestamp,
  })
  .refine((r) => r.id === `${r.dayId}::${r.sourceDayId}::${r.phraseIndex}`)
const setting = z
  .object({ key: z.enum(safeKeys), value: text })
  .refine((s) => s.key !== 'startDate' || (/^20/.test(s.value) && z.iso.date().safeParse(s.value).success))
const backup = z.object({
  app: z.literal('DevEnglish 90'),
  version: z.literal(1),
  exportedAt: text,
  dayProgress: z.array(day),
  flashcardReviews: z.array(review),
  appSettings: z.array(setting),
})
export function validateBackup(raw: unknown): asserts raw is BackupPayload {
  const result = backup.safeParse(raw)
  if (!result.success)
    throw Error('Copia incompleta o incompatible. Usa una exportación de DevEnglish 90 sin modificar.')
  const data = result.data
  for (const ids of [
    data.dayProgress.map((d) => d.dayId),
    data.flashcardReviews.map((r) => r.id),
    data.appSettings.map((s) => s.key),
  ]) {
    if (new Set<string | number>(ids).size !== ids.length)
      throw Error('La copia contiene registros duplicados. Revisa el archivo antes de importar.')
  }
}
export const recordingsSchema = z
  .array(
    z
      .object({
        id: text,
        dayId,
        kind: z.enum(['shadowing', 'speaking', 'checkpoint']),
        phraseIndex: z.int().min(-1),
        createdAt: timestamp,
        size: z.int().positive().max(100_000_000),
        durationSeconds: z.number().nonnegative(),
        label: text,
        mimeType: text.regex(/^audio\//),
        feedback: z
          .object({ model: text, repeat: schemas.repeat.optional(), speech: schemas.speech.optional() })
          .optional(),
      })
      .refine(
        (r) =>
          r.id === `day-${r.dayId}-${r.kind === 'shadowing' ? `shadow-${r.phraseIndex}` : r.kind}` &&
          (r.kind !== 'shadowing' || r.phraseIndex >= 0),
      ),
  )
  .refine((list) => new Set(list.map((r) => r.id)).size === list.length)
