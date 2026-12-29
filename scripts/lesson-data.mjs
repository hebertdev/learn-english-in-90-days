import { registerHooks } from 'node:module'
import { existsSync } from 'node:fs'

// Resolve the course's extensionless TypeScript imports in Node without starting Vite.
registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith('.') && context.parentURL) {
      for (const suffix of ['.ts', '/index.ts']) {
        const url = new URL(specifier + suffix, context.parentURL)
        if (existsSync(url)) return { url: url.href, shortCircuit: true }
      }
    }
    return nextResolve(specifier, context)
  },
})
export const { CURRICULUM_LESSONS: lessons } = await import('../src/data/curriculum.ts')
export const { READING_ALIGNMENTS_BY_DAY: readings, findSentenceAlignment: lookup } =
  await import('../src/data/alignments/index.ts')
export const { buildAlignedSentenceRender: render } = await import('../src/utils/sentenceChunkAlign.ts')
export function pairs(d) {
  const rows = []
  const add = (id, en, es, alignment = lookup(en, es)) => rows.push({ id, en, es, alignment })
  d.reading.sentences.forEach(({ en, es }, i) => add(`read${i}`, en, es, readings[d.dayId][i]))
  d.shadowing.forEach(({ en, es }, i) => add(`shadow${i}`, en, es))
  d.comprehension.forEach((q) => {
    add(q.id, q.question, q.questionEs)
    add(`a${q.id}`, q.sampleAnswer, q.sampleAnswerEs)
  })
  d.personalization.forEach((p) => add(p.id, p.example, p.exampleEs))
  const s = d.speaking
  add('talk', s.promptEn, s.promptEs)
  s.guidingPoints.forEach((en, i) => add(`guide${i}`, en, s.guidingPointsEs[i]))
  d.grammar.examples.forEach(({ en, es }, i) => add(`grammar${i}`, en, es))
  add('exercise', d.grammar.exercise.prompt, d.grammar.exercise.promptEs)
  return rows
}
