// OpenAI Structured Outputs requires every property to be required and closed objects.
const string = { type: 'string' }
const array = (items: object) => ({ type: 'array', items })
const object = (properties: Record<string, object>) => ({
  type: 'object',
  properties,
  required: Object.keys(properties),
  additionalProperties: false,
})
const pairs = array(array(string))
const item = object({
  id: string,
  rubric: object({
    points: { ...array({ type: 'integer' }), minItems: 5, maxItems: 5 },
    contradiction: { type: 'boolean' },
    errors: array(string),
    tipEs: string,
  }),
  feedbackEs: string,
  improvedEn: string,
  improvedEs: string,
  improvedPairs: pairs,
  extraIdeas: array(object({ en: string, es: string, pairs })),
})
const formats: Record<string, object> = {
  single: item,
  grammar: object({ correct: { type: 'boolean' }, feedbackEs: string }),
  translation: object({ correct: { type: 'boolean' }, feedbackEs: string, suggestedEn: string }),
  written: object({
    overallFeedbackEs: string,
    comprehensionFeedback: array(item),
    personalizationFeedback: array(item),
  }),
  conversation: object({ question: string, note: string }),
  extra: object({
    scenarioTitleEs: string,
    miniDialogue: array(object({ speaker: string, en: string, es: string })),
    quickQuiz: array(
      object({
        question: string,
        questionEs: string,
        options: array(string),
        answer: string,
        explanationEs: string,
      }),
    ),
    bonusSpeakingPromptEn: string,
    bonusSpeakingPromptEs: string,
  }),
}
export function responseFormat(kind: unknown) {
  if (typeof kind !== 'string' || !Object.hasOwn(formats, kind)) return { type: 'json_object' }
  return { type: 'json_schema', json_schema: { name: kind, strict: true, schema: formats[kind] } }
}
