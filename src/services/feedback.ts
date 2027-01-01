import { z } from 'zod'
import { rubric } from './rubric'

const s = z.string()
const alignment = z
  .array(z.tuple([s, s]))
  .optional()
  .catch(undefined)
const score = z.number().min(0).max(100)
const single = z
  .object({
    id: s,
    rubric,
    feedbackEs: s,
    improvedEn: s,
    improvedEs: s,
    improvedPairs: alignment,
    extraIdeas: z
      .array(z.object({ en: s, es: s, pairs: alignment }))
      .optional()
      .catch(undefined),
  })
  .transform((item) => ({ ...item, isGood: item.rubric.score >= 85 }))
export const schemas: Record<string, z.ZodType> = {
  single,
  grammar: z.object({ correct: z.boolean(), feedbackEs: z.string().trim().min(1) }),
  translation: z.object({ correct: z.boolean(), feedbackEs: s.trim().min(1), suggestedEn: s.trim() }),
  written: z.object({
    overallFeedbackEs: s.nullish().transform((v) => v ?? ''),
    comprehensionFeedback: z
      .array(single)
      .nullish()
      .transform((v) => v ?? []),
    personalizationFeedback: z
      .array(single)
      .nullish()
      .transform((v) => v ?? []),
  }),
  repeat: z.object({
    score,
    heardText: s,
    strengthsEs: s,
    encouragementEs: s,
    pronunciationIssues: z.array(z.object({ word: s, issueEs: s, tipEs: s })),
  }),
  speech: z.object({
    score,
    transcript: s,
    pronunciationNotesEs: s,
    naturalUpgrade: s,
    naturalUpgradeEs: s.optional(),
    naturalUpgradePairs: alignment,
    nextTipEs: s,
    grammarCorrections: z.array(z.object({ original: s, corrected: s, reasonEs: s })),
  }),
  extra: z.object({
    scenarioTitleEs: s,
    bonusSpeakingPromptEn: s,
    bonusSpeakingPromptEs: s,
    miniDialogue: z.array(z.object({ speaker: s, en: s, es: s })),
    quickQuiz: z.array(
      z.object({ question: s, questionEs: s, options: z.array(s), answer: s, explanationEs: s }),
    ),
  }),
  conversation: z.object({ question: s.min(1), note: s }),
}
export function validateFeedback(kind: string, data: unknown) {
  const result = schemas[kind].safeParse(data)
  if (!result.success) {
    throw new Error(
      'El tutor devolvió una respuesta incompleta. No se guardó la evaluación. Inténtalo de nuevo o cambia de modelo.',
    )
  }
  return result.data
}
