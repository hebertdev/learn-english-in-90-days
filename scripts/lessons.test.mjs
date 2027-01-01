import assert from 'node:assert/strict'
import test from 'node:test'
import { lessons, pairs, readings, render } from './lesson-data.mjs'
import { checkFlashcardAnswer } from '../src/utils/flashcardAnswer.ts'
import { grammarSentence, matchesGrammarAnswer } from '../src/utils/grammarExercise.ts'
import { checkComprehensionAnswer, checkPersonalizationAnswer } from '../src/utils/writtenOutputCheck.ts'

const lessonForDay = (day) => lessons[day - 1]

test('Curso completo: textos bilingües, glosario, duración y resaltado', () => {
  assert.deepEqual(
    lessons.map((d) => d.dayId),
    Array.from({ length: 90 }, (_, i) => i + 1),
  )
  for (const d of lessons) {
    const s = d.speaking
    assert.equal(s.guidingPoints.length, s.guidingPointsEs.length)
    assert.equal(Number(s.promptEn.match(/\d+(?=[ -]second)/)?.[0]), s.durationSeconds)
    assert.ok(s.promptEs.includes(`${s.durationSeconds} segundos`))
    assert.equal(readings[d.dayId].length, d.reading.sentences.length)
    for (const g of d.reading.glossary) {
      assert.ok(g.translation.trim() && g.pronunciation.trim() && g.usage.trim())
      assert.ok(
        d.reading.sentences.some((x) => x.en.toLowerCase().includes(g.term.toLowerCase())),
        `${d.dayId}: ${g.term}`,
      )
    }
    for (const { id, en, es, alignment } of pairs(d)) {
      const label = `Día ${d.dayId}, ${id}`
      assert.ok(en.trim() && es.trim() && alignment?.length, label)
      const r = render(en, es, alignment, d.reading.glossary)
      assert.equal(r.pairMeta.length, alignment.length, label)
      for (const [segments, text] of [
        [r.enSegments, en],
        [r.esSegments, es],
      ]) {
        assert.equal(segments.map((x) => x.text).join(''), text, label)
        for (const segment of segments) {
          if (segment.pairIndex === undefined) assert.doesNotMatch(segment.text, /[\p{L}\p{N}]/u, label)
        }
      }
      if (id !== 'talk' && id !== 'exercise') assert.deepEqual(en.match(/\d+/g), es.match(/\d+/g), label)
    }
  }
})

test('Comprensión y personalización: respuestas de referencia y ejemplos', () => {
  for (const d of lessons) {
    assert.equal(d.comprehension.length, 4)
    assert.equal(d.personalization.length, 3)
    for (const q of d.comprehension) {
      assert.ok(q.hintEs.trim())
      assert.equal(checkComprehensionAnswer(q, q.sampleAnswer).status, 'correct', `${d.dayId} ${q.id}`)
    }
    for (const p of d.personalization) {
      assert.match(p.template, /_{2,}/)
      assert.ok(p.instructionEs.trim())
      assert.equal(checkPersonalizationAnswer(p, p.example).label, 'Igual al ejemplo', `${d.dayId} ${p.id}`)
    }
  }
})

test('Gramática: cada hueco recibe su parte de la solución y el audio queda en inglés', () => {
  for (const d of lessons) {
    const e = d.grammar.exercise
    const n = e.prompt.match(/_{2,}/g)?.length ?? 0
    if (e.type === 'choice') assert.equal(e.options.filter((o) => matchesGrammarAnswer(e, o)).length, 1)
    else assert.ok(n > 0)
    if (n) assert.equal(n, e.answer.split(/\s*[,/]\s*/).length, String(d.dayId))
    for (const a of [e.answer, ...(e.acceptedAnswers ?? [])]) assert.ok(matchesGrammarAnswer(e, a))
    const solved = grammarSentence(e, true)
    assert.doesNotMatch(solved, /_{2,}|blank|[()]| \/ |Completa|Elige/, String(d.dayId))
    if (e.type === 'fill') assert.ok(matchesGrammarAnswer(e, solved), String(d.dayId))
    if (!n) assert.equal(solved, e.answer)
  }
  const solve = (day) => grammarSentence(lessonForDay(day).grammar.exercise, true)
  assert.equal(solve(9), "My classmate doesn't fear technical English anymore.")
  assert.equal(solve(23), 'Normally the API responds fast, but right now it is responding slowly.')
  assert.equal(solve(67), 'If I had a sabbatical year, I would build my own developer tool.')
  assert.equal(solve(88), 'Before joining DevEnglish 90, I had never spoken about my code aloud in English.')
  assert.ok(matchesGrammarAnswer(lessonForDay(9).grammar.exercise, 'doesn’t'))
  const firstDay = lessonForDay(1).grammar.exercise
  assert.ok(matchesGrammarAnswer(firstDay, 'Are you ready for day 1?'))
  assert.ok(matchesGrammarAnswer(firstDay, 'are you ready for day 1'))
  assert.ok(!matchesGrammarAnswer(firstDay, 'Is you ready for day 1?'))
  assert.ok(matchesGrammarAnswer(lessonForDay(16).grammar.exercise, 'Right now I’m writing the README file.'))
  assert.ok(
    matchesGrammarAnswer(
      lessonForDay(67).grammar.exercise,
      "If I had a sabbatical year, I'd build my own developer tool.",
    ),
  )
})

test('Día 1: nuevo comienzo, estado de ánimo y dos metas anuales', () => {
  const d = lessonForDay(1)
  assert.equal(d.date, '2027-01-01')
  for (const { alignment } of pairs(d).filter((p) => p.en.includes('fresh start'))) {
    assert.ok(alignment.some(([a, b]) => a === 'fresh start' && b === 'nuevo comienzo'))
  }
  assert.match(d.speaking.promptEs, /cómo te sientes y dos metas sencillas para este año/)
  assert.equal(
    checkPersonalizationAnswer(
      d.personalization[2],
      'This year I want to build a englishj app and stay excited.',
    ).status,
    'error',
  )
})

test('El resaltado conserva juntos los auxiliares y las expresiones sin traducción literal', () => {
  for (const [day, id, en, es] of [
    [1, 'q3', 'does the speaker want to study English', 'quiere estudiar inglés el hablante'],
    [3, 'read1', 'a tall glass', 'un vaso grande'],
    [3, 'shadow1', 'a tall glass', 'un vaso grande'],
    [3, 'aq2', 'a tall glass', 'un vaso grande'],
    [3, 'read5', 'We do not check', 'No revisamos'],
    [10, 'read4', 'a paperback book', 'un libro de tapa blanda'],
    [36, 'read7', 'Did the bill cost a lot', 'La cuenta costó mucho'],
    [70, 'read6', 'By 2:31 PM', 'Para las 2:31 p. m'],
  ]) {
    const row = pairs(lessonForDay(day)).find((pair) => pair.id === id)
    assert.ok(row, `Día ${day}, ${id}`)
    const result = render(row.en, row.es, row.alignment)
    assert.ok(result.pairMeta.some((pair) => pair.en === en && pair.es === es), `Día ${day}, ${id}`)
  }
})

test('Traducción de tarjetas: palabras, ubicación de signos y mayúsculas', () => {
  const model = 'Right now, I’m ready.'
  assert.deepEqual(checkFlashcardAnswer(" Right  now, I'm ready. ", model), {
    wordsMatch: true,
    score: 100,
    tips: [],
  })
  assert.deepEqual(checkFlashcardAnswer("right now I'm, ready!", model), {
    wordsMatch: true,
    score: 93,
    tips: [
      'En el modelo va «,» después de «Right now».',
      "En el modelo no va «,» después de «now I'm».",
      "En el modelo va «.» en lugar de «!» después de «I'm ready».",
      'Revisa las mayúsculas y minúsculas. El modelo escribe: «Right».',
    ],
  })
  assert.deepEqual(checkFlashcardAnswer('Right now, I am prepared.', model), {
    wordsMatch: false,
    score: 40,
    tips: [],
  })
  assert.deepEqual(checkFlashcardAnswer('Right now I’m almost ready', model), {
    wordsMatch: false,
    score: 76,
    tips: ['En el modelo va «,» después de «Right now».', "En el modelo va «.» después de «I'm ready»."],
  })
})
