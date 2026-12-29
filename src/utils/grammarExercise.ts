import type { GrammarExercise } from '../types/curriculum'

function fillSentence(prompt: string, answer?: string) {
  if (!/_{2,}/.test(prompt)) return answer ?? ''
  const sentence = prompt.slice(prompt.indexOf(': ') + 2).replace(/^"|"$/g, '')
  const answers = answer?.split(/\s*[,/]\s*/)
  let index = 0
  return sentence.replace(/(\s*)_{2,}(?:\s*\([^)]*\))?/g, (_, space: string) => {
    const part = answers?.[index++] ?? 'blank'
    return /^['’]/.test(part) ? part : space + part
  })
}

export function grammarSentence(exercise: GrammarExercise, solved: boolean) {
  return fillSentence(exercise.prompt, solved ? exercise.answer : undefined)
}

export function matchesGrammarAnswer(exercise: GrammarExercise, input: string) {
  const normalize = (value: string) =>
    value
      .trim()
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/\s+/g, ' ')
      .replace(/\s*[,/]\s*/g, ',')
      .replace(/\s*[.!?]+$/, '')
  const normalizedInput = normalize(input)
  return [exercise.answer, ...(exercise.acceptedAnswers ?? [])].some((answer) => {
    if (normalize(answer) === normalizedInput) return true
    return exercise.type === 'fill' && normalize(fillSentence(exercise.prompt, answer)) === normalizedInput
  })
}
