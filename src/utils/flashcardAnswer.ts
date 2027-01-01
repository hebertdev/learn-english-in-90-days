function splitSentence(sentence: string) {
  const normalized = sentence.normalize('NFC').replace(/[‘’]/g, "'").replace(/[“”]/g, '"')
  const words: string[] = []
  const punctuation: string[] = []
  let end = 0

  for (const match of normalized.matchAll(/[\p{L}\p{N}]+(?:['-][\p{L}\p{N}]+)*/gu)) {
    punctuation.push(normalized.slice(end, match.index).replace(/\s/g, ''))
    words.push(match[0])
    end = match.index + match[0].length
  }
  punctuation.push(normalized.slice(end).replace(/\s/g, ''))
  return { words, punctuation }
}

export function checkFlashcardAnswer(answer: string, reference: string) {
  const actual = splitSentence(answer)
  const expected = splitSentence(reference)
  const studentWords = actual.words.map((word) => word.toLowerCase())
  const modelWords = expected.words.map((word) => word.toLowerCase())
  const { edits, wordPositions } = alignWords(modelWords, studentWords)
  const wordsMatch = edits === 0
  const tips: string[] = []
  if (!studentWords.length) return { wordsMatch, score: 0, tips }

  for (const [i, marks] of expected.punctuation.entries()) {
    let positionInAnswer: number
    if (i === 0) positionInAnswer = 0
    else if (i === modelWords.length) positionInAnswer = studentWords.length
    else {
      const previousWord = wordPositions[i - 1]
      if (previousWord === undefined || wordPositions[i] !== previousWord + 1) continue
      positionInAnswer = previousWord + 1
    }
    const written = actual.punctuation[positionInAnswer]
    if (written === marks) continue
    const position =
      i === 0 ? 'al inicio' : `después de «${expected.words.slice(Math.max(0, i - 2), i).join(' ')}»`
    if (!written) tips.push(`En el modelo va «${marks}» ${position}.`)
    else if (!marks) tips.push(`En el modelo no va «${written}» ${position}.`)
    else tips.push(`En el modelo va «${marks}» en lugar de «${written}» ${position}.`)
  }

  const caseCorrections = expected.words.filter((word, i) => {
    const from = wordPositions[i]
    return from !== undefined && modelWords[i] === studentWords[from] && word !== actual.words[from]
  })
  const wordScore = Math.round(100 * (1 - edits / Math.max(modelWords.length, studentWords.length)))
  const score = Math.max(0, wordScore - Math.min(7, tips.length * 2) - Math.min(3, caseCorrections.length))
  if (caseCorrections.length > 0) {
    const examples = [...new Set(caseCorrections)].map((word) => `«${word}»`).join(', ')
    tips.push(`Revisa las mayúsculas y minúsculas. El modelo escribe: ${examples}.`)
  }
  return { wordsMatch, score, tips }
}

function alignWords(model: string[], student: string[]) {
  // Count word edits and align the phrases so an omission doesn't shift every punctuation comparison.
  const distance = Array.from({ length: model.length + 1 }, (_, i) =>
    Array.from({ length: student.length + 1 }, (_, j) => (i === 0 ? j : i)),
  )
  for (let i = 1; i <= model.length; i++) {
    for (let j = 1; j <= student.length; j++) {
      const substitution = model[i - 1] === student[j - 1] ? 0 : 1
      distance[i][j] = Math.min(
        distance[i - 1][j - 1] + substitution,
        distance[i - 1][j] + 1,
        distance[i][j - 1] + 1,
      )
    }
  }
  const wordPositions: (number | undefined)[] = []
  let i = model.length
  let j = student.length
  while (i > 0 && j > 0) {
    const substitution = model[i - 1] === student[j - 1] ? 0 : 1
    if (distance[i][j] === distance[i - 1][j - 1] + substitution) {
      wordPositions[i - 1] = j - 1
      i--
      j--
    } else if (distance[i][j] === distance[i - 1][j] + 1) {
      i--
    } else {
      j--
    }
  }
  return { edits: distance[model.length][student.length], wordPositions }
}
