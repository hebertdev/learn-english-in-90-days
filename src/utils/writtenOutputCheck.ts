import type { ComprehensionQuestion, PersonalizationPrompt } from '../types/curriculum'

export type CheckStatus = 'correct' | 'partial' | 'error'

export interface WrittenCheckResult {
  status: CheckStatus
  label: string
  feedbackEs: string
  tipsEs?: string[]
  matchedKeywords?: string[]
  missingKeywords?: string[]
}

const ENGLISH_STOPWORDS = new Set([
  'a',
  'an',
  'the',
  'and',
  'or',
  'but',
  'if',
  'in',
  'on',
  'at',
  'to',
  'for',
  'of',
  'with',
  'by',
  'from',
  'as',
  'about',
  'into',
  'that',
  'this',
  'these',
  'those',
  'it',
  'its',
  'he',
  'she',
  'they',
  'we',
  'i',
  'you',
  'my',
  'his',
  'her',
  'their',
  'our',
  'your',
  'is',
  'are',
  'am',
  'was',
  'were',
  'be',
  'been',
  'being',
  'do',
  'does',
  'did',
  'have',
  'has',
  'had',
  'will',
  'would',
  'can',
  'could',
  'should',
  'must',
  'not',
  'no',
  'yes',
  'very',
  'so',
  'too',
  'just',
  'also',
  'because',
  'when',
  'where',
  'while',
  'speaker',
  'author',
  'narrator',
  'person',
  'says',
  'mentions',
  'explains',
])

const SPANISH_MARKER_WORDS = new Set([
  'el',
  'la',
  'los',
  'las',
  'una',
  'unos',
  'unas',
  'que',
  'porque',
  'pero',
  'muy',
  'con',
  'para',
  'por',
  'esta',
  'está',
  'están',
  'estoy',
  'estamos',
  'es',
  'son',
  'soy',
  'tiene',
  'tengo',
  'tienen',
  'quiero',
  'quiere',
  'quieren',
  'ciudad',
  'tranquila',
  'tranquilo',
  'cansado',
  'cansada',
  'mañana',
  'hoy',
  'siempre',
  'nunca',
  'también',
  'tambien',
  'además',
  'ademas',
  'cuando',
  'donde',
  'como',
  'cómo',
  'más',
  'mas',
  'menos',
  'todo',
  'toda',
  'todos',
  'todas',
  'cada',
  'día',
  'dia',
  'semana',
  'año',
  'años',
  'trabajo',
  'estudiar',
  'hablar',
  'inglés',
  'ingles',
  'español',
  'tiempo',
  'libre',
  'construir',
  'proyectos',
  'pequeños',
  'constante',
  'durante',
  'minutos',
  'primero',
  'enero',
  'mi',
  'mis',
  'tu',
  'tus',
  'su',
  'sus',
  'nuestro',
  'nuestra',
  'ellos',
  'ellas',
  'nosotros',
  'yo',
])

const NUMBER_EQUIVALENTS: Record<string, string> = {
  '0': 'zero',
  '1': 'one',
  '2': 'two',
  '3': 'three',
  '4': 'four',
  '5': 'five',
  '6': 'six',
  '7': 'seven',
  '8': 'eight',
  '9': 'nine',
  '10': 'ten',
  '15': 'fifteen',
  '20': 'twenty',
  '25': 'twenty-five',
  '30': 'thirty',
  '40': 'forty',
  '45': 'forty-five',
  '50': 'fifty',
  '60': 'sixty',
  '90': 'ninety',
  '1st': 'first',
  '2nd': 'second',
  '3rd': 'third',
  '31st': 'thirty-first',
}

const CONTRACTION_EXPANSIONS: Array<[RegExp, string]> = [
  [/\bi'm\b/g, 'i am'],
  [/\byou're\b/g, 'you are'],
  [/\bhe's\b/g, 'he is'],
  [/\bshe's\b/g, 'she is'],
  [/\bit's\b/g, 'it is'],
  [/\bwe're\b/g, 'we are'],
  [/\bthey're\b/g, 'they are'],
  [/\bisn't\b/g, 'is not'],
  [/\baren't\b/g, 'are not'],
  [/\bwasn't\b/g, 'was not'],
  [/\bweren't\b/g, 'were not'],
  [/\bdon't\b/g, 'do not'],
  [/\bdoesn't\b/g, 'does not'],
  [/\bdidn't\b/g, 'did not'],
  [/\bwon't\b/g, 'will not'],
  [/\bcan't\b/g, 'cannot'],
  [/\bcouldn't\b/g, 'could not'],
  [/\bshouldn't\b/g, 'should not'],
  [/\bhaven't\b/g, 'have not'],
  [/\bhasn't\b/g, 'has not'],
  [/\bhadn't\b/g, 'had not'],
  [/\bi've\b/g, 'i have'],
  [/\bi'll\b/g, 'i will'],
  [/\bi'd\b/g, 'i would'],
  [/\bthere's\b/g, 'there is'],
]

function normalizeEnglish(raw: string): string {
  let s = raw.toLowerCase().replace(/[’‘`]/g, "'")
  for (const [rx, rep] of CONTRACTION_EXPANSIONS) {
    s = s.replace(rx, rep)
  }
  s = s.replace(/\b(\d+(?:st|nd|rd|th)?)\b/g, (m) => NUMBER_EQUIVALENTS[m] ?? m)
  return s
}

function tokenizeWords(raw: string): string[] {
  return (raw.toLowerCase().replace(/[’‘`]/g, "'").match(/[a-záéíóúüñ0-9]+(?:'[a-z]+)?/gi) ?? [])
}

function stemEn(word: string): string {
  const w = word.toLowerCase()
  if (w.length <= 3) return w
  if (w.endsWith('ies') && w.length > 4) return `${w.slice(0, -3)}y`
  if (w.endsWith('ing') && w.length > 5) return w.slice(0, -3)
  if (w.endsWith('ed') && w.length > 4) return w.slice(0, -2)
  if (w.endsWith('es') && w.length > 4) return w.slice(0, -2)
  if (w.endsWith('s') && !w.endsWith('ss') && w.length > 3) return w.slice(0, -1)
  return w
}

function wordsMatch(a: string, b: string): boolean {
  if (a === b) return true
  const sa = stemEn(a)
  const sb = stemEn(b)
  if (sa === sb) return true
  if (sa.length >= 4 && sb.length >= 4 && (sa.startsWith(sb) || sb.startsWith(sa))) {
    return Math.abs(sa.length - sb.length) <= 2
  }
  return false
}

function detectSpanishInput(raw: string): boolean {
  if (/[¿¡]/.test(raw)) return true
  const rawTokens = raw.match(/[A-Za-zÁÉÍÓÚÜÑáéíóúüñ0-9]+/g) ?? []
  const tokens = tokenizeWords(raw)
  if (tokens.length === 0) return false

  let esHits = 0
  let accentedLowerHits = 0
  for (const rt of rawTokens) {
    // Lowercase Spanish-accented words (ignoring proper names like "Sofía" and loanwords like "café")
    if (
      /^[a-z]/.test(rt) &&
      /[áéíóúüñ]/.test(rt) &&
      !['café', 'résumé', 'naïve'].includes(rt.toLowerCase())
    ) {
      accentedLowerHits++
    }
  }
  for (const t of tokens) {
    if (SPANISH_MARKER_WORDS.has(t)) esHits++
  }

  if (accentedLowerHits >= 1 && (esHits >= 1 || accentedLowerHits >= 2 || tokens.length <= 4)) {
    return true
  }
  return (
    (tokens.length <= 3 && esHits >= 1 && esHits / tokens.length >= 0.5) ||
    (tokens.length >= 4 && esHits >= 2 && esHits / tokens.length >= 0.35)
  )
}

interface GrammarIssue {
  messageEs: string
}

/**
 * Detects high-confidence grammar mistakes common among Spanish speakers learning English.
 */
function detectGrammarIssues(raw: string): GrammarIssue[] {
  const issues: GrammarIssue[] = []
  const trimmed = raw.trim()
  const norm = normalizeEnglish(trimmed)
  const isQuestion = trimmed.endsWith('?')
  if (/\ba\s+english\b/i.test(trimmed) || /\benglishj\b/i.test(trimmed)) {
    issues.push({
      messageEs: /\ba\s+englishj?\b/i.test(trimmed)
        ? 'Escribe “an English”: “English” empieza con sonido vocálico y lleva mayúscula.'
        : 'Revisa la ortografía: se escribe “English”.',
    })
  }

  if (!isQuestion) {
    // 1. Omitted subject before conjugated auxiliary / "to be":
    //    e.g., "no, is not tired", "is quiet", "are very happy", "yes, is tired", "because is fast"
    const missingSubjectStart =
      /^(?:(?:yes|no|well|actually|also|and|but|so|because)\s*[,;]?\s*)+(is|are|am|was|were|has|have|had|does|do|did|can|will|would|should|must)\b/i
    const startMatch = norm.match(missingSubjectStart)
    if (startMatch) {
      const verb = startMatch[1]
      // Allow imperatives starting with "do not..." / "be..." only if clearly imperative, not "no, is..."
      if (!(verb === 'do' && /^do\s+not\b/i.test(norm))) {
        issues.push({
          messageEs: `Falta el sujeto antes de "${verb}". En inglés no se puede omitir el sujeto como en español (ej.: "he / she / it / the speaker ${verb}...").`,
        })
      }
    } else {
      // Check mid-sentence clause after "because / so / that / ," directly followed by "is/are/was/were"
      const clauseMissingSubject =
        /\b(?:because|so|and|but)\s+(is|are|am|was|were)\b/i
      const clauseMatch = norm.match(clauseMissingSubject)
      // Exclude valid constructions like "and is" when coordinated with an earlier subject?
      // Wait: "it is bright and is clear" is rare; "because is" or "so is not" is almost always missing subject!
      if (clauseMatch && /\b(?:because|so)\s+(is|are|am|was|were)\b/i.test(norm)) {
        issues.push({
          messageEs: `Falta el sujeto después de "${clauseMatch[0].split(/\s+/)[0]}" (usa "it/he/she/they ${clauseMatch[1]}...").`,
        })
      }
    }
  }

  // 2. "no + verb" negation error ("I no like", "he no is", "no is tired", "they no have")
  const noPlusVerb =
    /\b(?:i|you|he|she|it|we|they|the\s+\w+)\s+no\s+(is|are|am|was|were|have|has|want|wants|like|likes|go|goes|work|works|study|studies|need|needs|know|knows|feel|feels|can|will)\b/i
  if (noPlusVerb.test(norm)) {
    issues.push({
      messageEs: 'Para negar en inglés no uses "no" antes del verbo; usa "do not / does not / is not / am not".',
    })
  } else if (/^no\s+(is|are|am|was|were|have|has)\b/i.test(norm)) {
    issues.push({
      messageEs: 'En inglés usa "No, [sujeto] is/am/are not..." (con coma y sujeto, nunca "no is...").',
    })
  }

  // 3. Subject-verb "to be" agreement errors ("I is", "I are", "he are", "she are", "it are", "they is", "we is", "you is")
  const badBe = norm.match(
    /\b(i\s+(?:is|are)|(?:he|she|it)\s+(?:are|am)|(?:we|you|they)\s+(?:is|am))\b/i,
  )
  if (badBe) {
    issues.push({
      messageEs: `Revisa la concordancia del verbo "to be" en "${badBe[1]}" (I am / he-she-it is / you-we-they are).`,
    })
  }

  // 4. "he/she/it don't" -> "doesn't"
  if (/\b(?:he|she|it)\s+do\s+not\b/i.test(norm)) {
    issues.push({
      messageEs: 'Con "he / she / it" en presente simple negativo usa "does not (doesn\'t)" en lugar de "do not".',
    })
  }

  // 5. "I have X years" calque from Spanish "tengo X años"
  if (/\b(?:i|he|she|they|we)\s+(?:have|has)\s+\w+\s+years\b/i.test(norm)) {
    issues.push({
      messageEs: 'Para la edad en inglés se usa el verbo "to be" ("I am ... years old"), no "have".',
    })
  }

  return issues
}

function hasSentenceStructure(norm: string): boolean {
  const tokens = tokenizeWords(norm)
  if (tokens.length < 3) return false

  // Reject bare infinitive / base-verb fragments missing a subject (e.g., "build small software projects and stay consistent")
  if (
    /^(?:build|study|work|write|read|speak|learn|stay|make|create|fix|run|test|use|check|open|close|save|eat|drink|wake|walk|sit|talk|share|cook|organize|block|practice|improve|deploy|refactor|review|explain|listen|watch|play|clean|prepare|buy|sell|send|call|meet|visit|travel|help|keep|start|finish|plan|try|avoid|reduce|increase|understand|remember|practice|compare|record)\b/i.test(
      norm,
    )
  ) {
    return false
  }

  // Strip an optional leading clause connector or prepositional phrase followed by a comma
  // e.g. "In the evening, the family eats..." / "For dinner, the speaker cooks..." / "Because they sit..."
  let core = norm.trim()
  const commaLead = core.match(
    /^(?:in|on|at|for|during|after|before|by|with|without|from|under|over|near|every|next|last|this|today|yesterday|tomorrow|sometimes|usually|always|first|second|finally|then|however|also|yes|no)\b[^,]{0,45},\s*(.+)$/i,
  )
  if (commaLead && commaLead[1]) {
    core = commaLead[1].trim()
  } else if (/^(?:for|in|on|at|to|with|from|during|after|before|by)\b/i.test(core)) {
    // Leading preposition with NO comma: only valid if it contains an explicit subject + auxiliary/verb
    return /\b(?:i|you|he|she|it|we|they|there|the\s+\w+|my\s+\w+|his\s+\w+|her\s+\w+|our\s+\w+|their\s+\w+)\s+(?:am|is|are|was|were|have|has|had|do|does|did|can|cannot|could|will|would|should|must|\w+(?:s|ed))\b/i.test(
      core,
    )
  }

  core = core.replace(/^(?:because|when|while|if|although|since|so|that)\s+/i, '').trim()
  const coreTokens = tokenizeWords(core)
  if (coreTokens.length < 3) {
    // Allow short complete clauses like "he is not", "it works", "they do"
    return (
      coreTokens.length >= 2 &&
      /^(?:i|you|he|she|it|we|they|there)\s+(?:am|is|are|was|were|do|does|did|can|cannot|will|would|have|has|had|\w+(?:s|ed))\b/i.test(
        core,
      )
    )
  }

  // Must contain a plausible subject + finite verb/auxiliary somewhere in the core clause
  const hasAuxiliaryOrCommonVerb =
    /\b(am|is|are|was|were|be|been|have|has|had|do|does|did|can|cannot|could|will|would|should|must|want|wants|wanted|need|needs|needed|like|likes|liked|love|loves|hate|hates|work|works|worked|study|studies|studied|use|uses|used|make|makes|made|build|builds|built|write|writes|wrote|read|reads|check|checks|checked|run|runs|ran|open|opens|opened|fix|fixes|fixed|test|tests|tested|go|goes|went|get|gets|got|take|takes|took|give|gives|gave|say|says|said|tell|tells|told|think|thinks|thought|know|knows|knew|feel|feels|felt|help|helps|helped|keep|keeps|kept|start|starts|started|try|tries|tried|prefer|prefers|plan|plans|hope|hopes|live|lives|eat|eats|drink|drinks|wake|wakes|sleep|sleeps|talk|talks|speak|speaks|learn|learns|review|reviews|save|saves|close|closes|show|shows|send|sends|share|shares|cook|cooks|carry|carries|organize|organizes|serve|serves|block|blocks|mean|means|require|requires|highlight|highlights|suggest|suggests|print|prints|appear|appears|refresh|refreshes|play|plays|watch|watches|listen|listens|decide|decides|notice|noticed|avoid|avoids|deploy|deploys|refactor|refactors|debug|debugs|monitor|monitors|track|tracks|compare|compares|record|records|leave|leaves|left|scan|scans|set|sets|explain|explains|stage|stages|sit|sits|sat|call|calls|switch|switches|tidy|tidies|prepare|prepares|waste|wastes|lift|lifts|catch|catches|look|looks|paste|pastes|pay|pays|paid|buy|buys|bought|bring|brings|brought|come|comes|came|see|sees|saw|find|finds|found|put|puts|become|becomes|became|turn|turns|move|moves|change|changes|add|adds|remove|removes|update|updates|create|creates|focus|focuses|spend|spends|spent|pass|passes|fail|fails|hold|holds|held|stand|stands|stood|meet|meets|met|begin|begins|began|choose|chooses|chose|break|breaks|broke|send|sent|lose|loses|lost|win|wins|won|grow|grows|grew|teach|teaches|taught|understand|understands|understood)\b/i.test(
      core,
    )

  if (hasAuxiliaryOrCommonVerb) return true

  // General fallback: pronoun or determiner+noun followed by a conjugated/inflected word (-s/-ed)
  return /\b(?:i|you|he|she|it|we|they|the\s+\w+|my\s+\w+|his\s+\w+|her\s+\w+|our\s+\w+|their\s+\w+|a\s+\w+|an\s+\w+)\s+(?:always|usually|often|never|sometimes|still|already|also|just|really|quickly|carefully\s+)?[a-z]{3,}(?:s|ed)\b/i.test(
    core,
  )
}

function extractContentKeywords(sampleAnswer: string, question: string): string[] {
  const sampleNorm = normalizeEnglish(sampleAnswer)
  const questionNorm = normalizeEnglish(question)
  const qTokens = new Set(tokenizeWords(questionNorm).map(stemEn))

  const allSampleTokens = tokenizeWords(sampleNorm).filter(
    (w) => w.length >= 2 && !ENGLISH_STOPWORDS.has(w),
  )

  // Prefer words that are NEW answer information (not merely repeated from the question)
  const answerSpecific = allSampleTokens.filter((w) => !qTokens.has(stemEn(w)))
  const base = answerSpecific.length >= 2 ? answerSpecific : allSampleTokens

  // Deduplicate by stem while preserving readable original word
  const seen = new Set<string>()
  const unique: string[] = []
  for (const w of base) {
    const st = stemEn(w)
    if (!seen.has(st)) {
      seen.add(st)
      unique.push(w)
    }
  }
  return unique
}

/**
 * Evaluates a Block 3 Section 1 comprehension answer locally (instant, offline).
 */
export function checkComprehensionAnswer(
  question: ComprehensionQuestion,
  userAnswer: string,
): WrittenCheckResult {
  const trimmed = userAnswer.trim()

  if (!trimmed) {
    return {
      status: 'error',
      label: 'Sin responder',
      feedbackEs: 'Aún no has escrito tu respuesta en inglés.',
    }
  }

  if (detectSpanishInput(trimmed)) {
    return {
      status: 'error',
      label: 'En español',
      feedbackEs: 'Detectamos palabras en español. Intenta escribir tu respuesta completamente en inglés.',
    }
  }

  const normUser = normalizeEnglish(trimmed)
  const normSample = normalizeEnglish(question.sampleAnswer)
  const userTokens = tokenizeWords(normUser)

  // Check yes/no polarity mismatch if sample answer explicitly starts with Yes or No
  const sampleStartsYes = /^yes\b/.test(normSample)
  const sampleStartsNo = /^no\b/.test(normSample)
  const userStartsYes = /^yes\b/.test(normUser)
  const userStartsNo = /^no\b/.test(normUser)
  const userHasNegation = /\b(not|no|never|none|nothing|neither|cannot)\b/.test(normUser)
  const sampleHasNegation = /\b(not|no|never|none|nothing|neither|cannot)\b/.test(normSample)

  if ((sampleStartsNo && userStartsYes) || (sampleStartsYes && userStartsNo)) {
    return {
      status: 'error',
      label: 'Revisar sentido',
      feedbackEs: sampleStartsNo
        ? 'Revisa la lectura: la respuesta correcta es negativa ("No, ...").'
        : 'Revisa la lectura: la respuesta correcta es afirmativa ("Yes, ...").',
    }
  }

  // Grammar check (catches "no, is not tired", "I no like", "he are", etc.)
  const grammarIssues = detectGrammarIssues(trimmed)
  if (grammarIssues.length > 0) {
    return {
      status: 'error',
      label: 'Error gramatical',
      feedbackEs: grammarIssues[0].messageEs,
      tipsEs: grammarIssues.slice(1).map((g) => g.messageEs),
    }
  }

  // Polarity check when sample has explicit negation ("is not tired") and user forgot negation
  if (sampleStartsNo && !userHasNegation) {
    return {
      status: 'error',
      label: 'Falta negación',
      feedbackEs: 'Según la lectura, esta respuesta debe ser negativa (usa "not" / "no").',
    }
  }
  if (!sampleHasNegation && !sampleStartsNo && userStartsNo) {
    return {
      status: 'error',
      label: 'Revisar sentido',
      feedbackEs: 'La respuesta en la lectura es afirmativa, no negativa.',
    }
  }

  // Keyword coverage against the expected sample answer
  const keywords = extractContentKeywords(question.sampleAnswer, question.question)
  const matched: string[] = []
  const missing: string[] = []

  for (const kw of keywords) {
    if (userTokens.some((ut) => wordsMatch(ut, kw))) {
      matched.push(kw)
    } else {
      missing.push(kw)
    }
  }

  const ratio = keywords.length > 0 ? matched.length / keywords.length : 1
  const fullSentence = normUser === normSample || hasSentenceStructure(normUser)

  // Check if user wrote too few matching keywords
  if (ratio < 0.34 && !(sampleStartsNo && userStartsNo && userHasNegation)) {
    return {
      status: 'error',
      label: 'Revisar contenido',
      feedbackEs:
        'Tu respuesta no coincide con la información clave de la lectura. Revisa la pista o consulta la referencia.',
      matchedKeywords: matched,
      missingKeywords: missing.slice(0, 4),
    }
  }

  const minorTips: string[] = []
  if (/^[a-z]/.test(trimmed)) {
    minorTips.push('Empieza la oración con mayúscula.')
  }
  if (/\benglish\b/.test(trimmed)) {
    minorTips.push('Escribe "English" siempre con mayúscula inicial.')
  }
  if (/(?:^|\s)i(?:\s|'|$)/.test(trimmed)) {
    minorTips.push('El pronombre "I" siempre va en mayúscula.')
  }
  if (!/[.!?]$/.test(trimmed)) {
    minorTips.push('Agrega punto final al terminar la oración.')
  }

  // If user answered with a fragment instead of a complete sentence (e.g. "for twenty minutes" or "build small software projects...")
  if (!fullSentence) {
    return {
      status: 'partial',
      label: 'Incompleta',
      feedbackEs:
        '¡Buena idea clave! Pero es una frase suelta: intenta escribir una oración completa con sujeto y verbo (por ejemplo: "The speaker wants to..." o "He/She...").',
      tipsEs: minorTips.length > 0 ? minorTips : undefined,
      matchedKeywords: matched,
      missingKeywords: missing.slice(0, 3),
    }
  }

  // Full sentence, but missed most of the key answer words
  if (ratio < 0.5 && matched.length < 2 && !(sampleStartsNo && userHasNegation && matched.length >= 1)) {
    return {
      status: 'partial',
      label: 'Casi listo',
      feedbackEs:
        'Buena estructura, pero faltan detalles clave de la lectura. Compara con la referencia para completarla.',
      tipsEs: minorTips.length > 0 ? minorTips : undefined,
      matchedKeywords: matched,
      missingKeywords: missing.slice(0, 4),
    }
  }

  // Solid full sentence with key concepts!
  return {
    status: 'correct',
    label: 'Correcto',
    feedbackEs:
      minorTips.length > 0
        ? `¡Muy bien! Respondiste con la idea correcta y buena estructura. (${minorTips.join(' ')})`
        : '¡Excelente! Respuesta completa, clara y con los datos clave de la lectura.',
    matchedKeywords: matched,
  }
}

/**
 * Evaluates a Block 3 Section 2 personalization answer locally (instant, offline).
 */
export function checkPersonalizationAnswer(
  prompt: PersonalizationPrompt,
  userAnswer: string,
): WrittenCheckResult {
  const trimmed = userAnswer.trim()

  if (!trimmed) {
    return {
      status: 'error',
      label: 'Sin responder',
      feedbackEs: 'Escribe tu frase personalizada en inglés usando la plantilla.',
    }
  }

  if (/_{2,}/.test(trimmed)) {
    return {
      status: 'error',
      label: 'Espacios vacíos',
      feedbackEs: 'Todavía quedan guiones bajos (___) sin completar. Reemplázalos con tus propias palabras en inglés.',
    }
  }

  if (detectSpanishInput(trimmed)) {
    return {
      status: 'error',
      label: 'En español',
      feedbackEs: 'Detectamos palabras en español. Escribe toda tu frase en inglés.',
    }
  }

  const grammarIssues = detectGrammarIssues(trimmed)
  if (grammarIssues.length > 0) {
    return {
      status: 'error',
      label: 'Error gramatical',
      feedbackEs: grammarIssues[0].messageEs,
      tipsEs: grammarIssues.slice(1).map((g) => g.messageEs),
    }
  }

  const normUser = normalizeEnglish(trimmed)
  const normExample = normalizeEnglish(prompt.example)
  const userTokens = tokenizeWords(normUser)

  // Check if user copied the example verbatim
  if (
    normUser.replace(/[^a-z0-9\s]/g, '').trim() ===
    normExample.replace(/[^a-z0-9\s]/g, '').trim()
  ) {
    return {
      status: 'partial',
      label: 'Igual al ejemplo',
      feedbackEs:
        'Copiaste el ejemplo tal cual. Cambia los detalles para hablar de tu propia vida o proyectos.',
    }
  }

  // Extract fixed anchor words from the template (outside the ___ blanks)
  const blankCount = (prompt.template.match(/_{2,}/g) ?? []).length
  const templateFixed = prompt.template.replace(/_{2,}/g, ' ')
  const templateTokens = tokenizeWords(normalizeEnglish(templateFixed))
  const templateAnchors = templateTokens.filter(
    (w) => w.length >= 2 && !['a', 'an', 'the', 'my', 'i', 'and', 'to', 'in', 'on', 'at', 'of'].includes(w),
  )
  const matchedAnchors = templateAnchors.filter((a) =>
    userTokens.some((ut) => wordsMatch(ut, a)),
  )
  const anchorRatio = templateAnchors.length > 0 ? matchedAnchors.length / templateAnchors.length : 1

  const minExpectedWords = Math.max(4, templateTokens.length + blankCount)
  if (userTokens.length < 4) {
    return {
      status: 'error',
      label: 'Muy corta',
      feedbackEs: 'Tu frase es demasiado corta. Completa toda la plantilla formando una oración completa en inglés.',
    }
  }

  const minorTips: string[] = []
  if (/^[a-z]/.test(trimmed)) {
    minorTips.push('Empieza con mayúscula.')
  }
  if (/\benglish\b/.test(trimmed)) {
    minorTips.push('Escribe "English" con mayúscula.')
  }
  if (/(?:^|\s)i(?:\s|'|$)/.test(trimmed)) {
    minorTips.push('El pronombre "I" siempre va en mayúscula.')
  }
  if (!/[.!?]$/.test(trimmed)) {
    minorTips.push('Termina con punto final.')
  }

  if (anchorRatio < 0.35 || userTokens.length < Math.max(4, Math.floor(minExpectedWords * 0.6))) {
    return {
      status: 'partial',
      label: 'Revisar plantilla',
      feedbackEs:
        'Intenta usar la estructura propuesta en la plantilla y completar todas las partes de la idea.',
      tipsEs: minorTips.length > 0 ? minorTips : undefined,
    }
  }

  if (!hasSentenceStructure(normUser)) {
    return {
      status: 'partial',
      label: 'Falta verbo/sujeto',
      feedbackEs: 'Asegúrate de formar una oración completa con sujeto y verbo conjugado en inglés.',
      tipsEs: minorTips.length > 0 ? minorTips : undefined,
    }
  }

  return {
    status: 'correct',
    label: '¡Bien hecha!',
    feedbackEs:
      minorTips.length > 0
        ? `Buena adaptación en inglés siguiendo la plantilla. (${minorTips.join(' ')})`
        : '¡Excelente adaptación! Ahora léela en voz alta al menos 2 veces.',
  }
}
