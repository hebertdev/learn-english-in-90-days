import type { AlignedChunkPair, SentenceAlignment } from '../data/alignments/types'
import type { VocabularyItem } from '../types/curriculum'

/**
 * Core high-frequency English -> Spanish equivalents to seed the automatic
 * runtime aligner for dynamic sentences (such as Gemini AI-generated dialogues
 * or quizzes that are not in the precomputed alignment tables).
 */
const CORE_EN_ES_SEED: Record<string, string[]> = {
  i: ['yo'],
  'i am': ['estoy', 'soy'],
  "i'm": ['estoy', 'soy'],
  'i have': ['tengo', 'he'],
  'i do not': ['no'],
  "i don't": ['no'],
  you: ['tú', 'usted', 'te'],
  'you are': ['eres', 'estás', 'son', 'están'],
  "you're": ['eres', 'estás'],
  he: ['él'],
  'he is': ['él es', 'él está', 'es', 'está'],
  she: ['ella'],
  'she is': ['ella es', 'ella está', 'es', 'está'],
  it: ['eso', 'esto', 'lo', 'la'],
  'it is': ['es', 'está'],
  "it's": ['es', 'está'],
  we: ['nosotros', 'nosotras'],
  'we are': ['somos', 'estamos'],
  they: ['ellos', 'ellas'],
  'they are': ['son', 'están'],
  my: ['mi', 'mis'],
  your: ['tu', 'tus', 'su', 'sus'],
  his: ['su', 'sus'],
  her: ['su', 'sus'],
  our: ['nuestro', 'nuestra', 'nuestros', 'nuestras'],
  their: ['su', 'sus'],
  the: ['el', 'la', 'los', 'las'],
  a: ['un', 'una'],
  an: ['un', 'una'],
  and: ['y', 'e'],
  or: ['o', 'u'],
  but: ['pero', 'sino'],
  because: ['porque'],
  so: ['así que', 'entonces', 'tan', 'para'],
  if: ['si'],
  when: ['cuando', 'cuándo'],
  while: ['mientras'],
  that: ['que', 'eso', 'esa', 'ese'],
  this: ['esto', 'esta', 'este'],
  these: ['estos', 'estas'],
  those: ['esos', 'esas', 'aquellos'],
  in: ['en', 'dentro de'],
  on: ['en', 'sobre', 'el', 'la'],
  at: ['en', 'a', 'a las', 'a la'],
  to: ['a', 'para', 'hacia'],
  for: ['para', 'por', 'durante'],
  with: ['con'],
  without: ['sin'],
  from: ['de', 'desde'],
  of: ['de', 'del'],
  about: ['sobre', 'acerca de'],
  before: ['antes', 'antes de'],
  after: ['después', 'después de'],
  during: ['durante'],
  between: ['entre'],
  under: ['bajo', 'debajo de'],
  over: ['sobre', 'encima de'],
  is: ['es', 'está'],
  are: ['son', 'están', 'eres', 'estás'],
  am: ['soy', 'estoy'],
  was: ['era', 'estaba', 'fue', 'estuvo'],
  were: ['eran', 'estaban', 'fueron', 'estuvieron'],
  be: ['ser', 'estar'],
  not: ['no'],
  no: ['no', 'ningún', 'ninguna'],
  yes: ['sí'],
  do: ['hacer', 'haces', 'hacen'],
  does: ['hace'],
  did: ['hizo', 'hiciste'],
  can: ['puede', 'puedo', 'puedes', 'podemos', 'pueden', 'poder'],
  could: ['podría', 'pudo', 'podía'],
  should: ['debería', 'deberías', 'deberíamos', 'deben'],
  must: ['debe', 'debo', 'deben', 'tener que'],
  will: ['va a', 'será', 'hará'],
  would: ['sería', 'haría', 'me gustaría'],
  what: ['qué', 'cuál', 'lo que'],
  how: ['cómo', 'cuánto'],
  why: ['por qué'],
  where: ['dónde', 'donde'],
  who: ['quién', 'quien', 'quiénes'],
  which: ['cuál', 'qué', 'el cual'],
  'how many': ['cuántos', 'cuántas'],
  'how much': ['cuánto', 'cuánta'],
  'there is': ['hay'],
  'there are': ['hay'],
  'going to': ['va a', 'voy a', 'vas a', 'vamos a', 'van a'],
  very: ['muy'],
  more: ['más'],
  most: ['más', 'la mayoría'],
  less: ['menos'],
  also: ['también'],
  too: ['también', 'demasiado'],
  always: ['siempre'],
  never: ['nunca'],
  often: ['a menudo', 'frecuentemente'],
  sometimes: ['a veces'],
  usually: ['normalmente', 'usualmente', 'por lo general'],
  already: ['ya'],
  still: ['todavía', 'aún'],
  yet: ['todavía', 'aún'],
  now: ['ahora'],
  today: ['hoy'],
  tomorrow: ['mañana'],
  yesterday: ['ayer'],
  every: ['cada', 'todos los', 'todas las'],
  all: ['todo', 'toda', 'todos', 'todas'],
  some: ['algunos', 'algunas', 'algo de', 'unos'],
  any: ['algún', 'alguna', 'cualquier', 'ningún'],
  new: ['nuevo', 'nueva', 'nuevos', 'nuevas'],
  old: ['viejo', 'vieja', 'antiguo', 'antigua'],
  good: ['bueno', 'buena', 'buen', 'buenos'],
  bad: ['malo', 'mala', 'mal'],
  big: ['grande', 'gran', 'grandes'],
  small: ['pequeño', 'pequeña', 'pequeños', 'pequeñas'],
  first: ['primero', 'primera', 'primer'],
  last: ['último', 'última', 'pasado', 'pasada'],
  next: ['próximo', 'próxima', 'siguiente'],
  same: ['mismo', 'misma'],
  different: ['diferente', 'diferentes', 'distinto'],
  important: ['importante', 'importantes'],
  simple: ['simple', 'simples', 'sencillo', 'sencilla'],
  clear: ['claro', 'clara', 'despejado'],
  fast: ['rápido', 'rápida'],
  slow: ['lento', 'lenta'],
  easy: ['fácil', 'fáciles'],
  hard: ['difícil', 'duro'],
  difficult: ['difícil', 'difíciles'],
  time: ['tiempo', 'vez', 'hora'],
  day: ['día', 'días'],
  week: ['semana', 'semanas'],
  month: ['mes', 'meses'],
  year: ['año', 'años'],
  morning: ['mañana'],
  afternoon: ['tarde'],
  evening: ['noche', 'tarde-noche'],
  night: ['noche'],
  work: ['trabajo', 'trabajar', 'funciona'],
  code: ['código', 'programar'],
  team: ['equipo'],
  project: ['proyecto'],
  bug: ['error', 'bug', 'fallo'],
  error: ['error', 'fallo'],
  feature: ['funcionalidad', 'característica'],
  test: ['prueba', 'probar', 'test'],
  tests: ['pruebas', 'tests'],
  server: ['servidor'],
  user: ['usuario'],
  users: ['usuarios'],
  file: ['archivo'],
  files: ['archivos'],
  problem: ['problema'],
  solution: ['solución'],
  question: ['pregunta'],
  answer: ['respuesta', 'responder'],
  english: ['inglés'],
  spanish: ['español'],
}

const ACCENT_MAP: Record<string, string> = {
  á: 'a',
  é: 'e',
  í: 'i',
  ó: 'o',
  ú: 'u',
  ü: 'u',
  ñ: 'n',
  Á: 'a',
  É: 'e',
  Í: 'i',
  Ó: 'o',
  Ú: 'u',
  Ü: 'u',
  Ñ: 'n',
}

/**
 * Strips Spanish accents preserving exact 1-to-1 character indices with the input.
 */
function stripAccents(str: string): string {
  let out = ''
  for (let i = 0; i < str.length; i++) {
    const ch = str[i]
    out += ACCENT_MAP[ch] ?? ch.toLowerCase()
  }
  return out
}

function isWordChar(ch: string | undefined): boolean {
  if (!ch) return false
  return /[\p{L}\p{N}]/u.test(ch)
}

interface Token {
  text: string
  norm: string
  start: number
  end: number
}

function tokenize(sentence: string): Token[] {
  const tokens: Token[] = []
  const rx = /[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu
  let m: RegExpExecArray | null
  while ((m = rx.exec(sentence)) !== null) {
    if (m[0].includes('_')) continue
    tokens.push({
      text: m[0],
      norm: stripAccents(m[0]),
      start: m.index,
      end: m.index + m[0].length,
    })
  }
  return tokens
}

function findClosestSpan(
  haystack: string,
  hayNorm: string,
  needle: string,
  occupied: Array<[number, number]>,
  targetRatio: number,
): [number, number] | null {
  const needleNorm = stripAccents(needle).trim()
  if (!needleNorm || needleNorm.length < 1) return null

  let best: [number, number] | null = null
  let bestDist = Infinity

  let idx = 0
  while (idx <= hayNorm.length - needleNorm.length) {
    const pos = hayNorm.indexOf(needleNorm, idx)
    if (pos === -1) break
    const end = pos + needleNorm.length
    const leftOk = pos === 0 || !isWordChar(haystack[pos - 1])
    const rightOk = end === haystack.length || !isWordChar(haystack[end])
    const overlaps = occupied.some(([s, e]) => pos < e && end > s)
    if (leftOk && rightOk && !overlaps) {
      const ratio = haystack.length > 0 ? pos / haystack.length : 0
      const dist = Math.abs(ratio - targetRatio)
      if (dist < bestDist) {
        bestDist = dist
        best = [pos, end]
      }
    }
    idx = pos + 1
  }

  return best
}

function isCognateMatch(enNorm: string, esNorm: string): boolean {
  if (enNorm.length < 4 || esNorm.length < 4) return false
  if (enNorm === esNorm) return true
  const maxLen = Math.max(enNorm.length, esNorm.length)
  const minLen = Math.min(enNorm.length, esNorm.length)
  if (minLen / maxLen < 0.6) return false
  let prefix = 0
  while (prefix < minLen && enNorm[prefix] === esNorm[prefix]) {
    prefix++
  }
  return prefix >= Math.max(4, Math.floor(minLen * 0.72))
}

/**
 * Automatic runtime EN<->ES chunk aligner used as a fallback for dynamic sentences
 * (e.g. Gemini AI-generated dialogues, quizzes, or custom sentences not in the
 * precomputed curriculum alignment map).
 */
export function autoAlignSentencePair(
  enSentence: string,
  esSentence: string,
  lexicon: Map<string, Set<string>>,
  glossary: VocabularyItem[] = [],
): SentenceAlignment {
  if (!enSentence.trim() || !esSentence.trim()) return []

  const enTokens = tokenize(enSentence)
  const esTokens = tokenize(esSentence)
  if (enTokens.length === 0 || esTokens.length === 0) return []

  const esNormFull = stripAccents(esSentence)
  const occEn: Array<[number, number]> = []
  const occEs: Array<[number, number]> = []
  const matched: Array<{ enStart: number; en: string; es: string }> = []

  const isEnOccupied = (start: number, end: number) =>
    occEn.some(([s, e]) => start < e && end > s)

  const getCandidates = (enPhraseNorm: string): string[] => {
    const out = new Set<string>()
    const fromLex = lexicon.get(enPhraseNorm)
    if (fromLex) {
      for (const v of fromLex) out.add(v)
    }
    const fromSeed = CORE_EN_ES_SEED[enPhraseNorm]
    if (fromSeed) {
      for (const v of fromSeed) out.add(v)
    }
    return Array.from(out).sort((a, b) => b.length - a.length)
  }

  // Pass 0: Glossary terms (highest semantic priority)
  const sortedGlossary = [...glossary].sort((a, b) => b.term.length - a.term.length)
  for (const item of sortedGlossary) {
    const enNormFull = stripAccents(enSentence)
    const spanEn = findClosestSpan(enSentence, enNormFull, item.term, occEn, 0.5)
    if (!spanEn) continue
    const ratio = spanEn[0] / Math.max(1, enSentence.length)
    const alts = item.translation
      .split(/[/,;()]/)
      .map((s) => s.trim())
      .filter((s) => s.length >= 2)
    for (const alt of alts) {
      const spanEs = findClosestSpan(esSentence, esNormFull, alt, occEs, ratio)
      if (spanEs) {
        occEn.push(spanEn)
        occEs.push(spanEs)
        matched.push({
          enStart: spanEn[0],
          en: enSentence.slice(spanEn[0], spanEn[1]),
          es: esSentence.slice(spanEs[0], spanEs[1]),
        })
        break
      }
    }
  }

  // Pass 1: Multi-word and single-word lexicon matches (3-grams -> 2-grams -> 1-grams)
  for (const n of [3, 2, 1]) {
    for (let i = 0; i <= enTokens.length - n; i++) {
      const first = enTokens[i]
      const last = enTokens[i + n - 1]
      if (isEnOccupied(first.start, last.end)) continue

      const enSlice = enSentence.slice(first.start, last.end)
      const enKey = stripAccents(enSlice)
      const candidates = getCandidates(enKey)
      if (candidates.length === 0) continue

      const ratio = first.start / Math.max(1, enSentence.length)
      for (const cand of candidates) {
        const spanEs = findClosestSpan(esSentence, esNormFull, cand, occEs, ratio)
        if (spanEs) {
          occEn.push([first.start, last.end])
          occEs.push(spanEs)
          matched.push({
            enStart: first.start,
            en: enSlice,
            es: esSentence.slice(spanEs[0], spanEs[1]),
          })
          break
        }
      }
    }
  }

  // Pass 2: Cognate & identical-token matches (tech terms, names, numbers, Latin roots)
  for (const enTok of enTokens) {
    if (isEnOccupied(enTok.start, enTok.end)) continue
    const ratio = enTok.start / Math.max(1, enSentence.length)

    let bestEs: Token | null = null
    let bestScore = Infinity

    for (const esTok of esTokens) {
      if (occEs.some(([s, e]) => esTok.start < e && esTok.end > s)) continue
      const exactMatch = enTok.norm === esTok.norm && enTok.norm.length >= 2
      const cogMatch = !exactMatch && isCognateMatch(enTok.norm, esTok.norm)
      if (!exactMatch && !cogMatch) continue

      const esRatio = esTok.start / Math.max(1, esSentence.length)
      const score = Math.abs(esRatio - ratio) + (exactMatch ? 0 : 0.2)
      if (score < bestScore) {
        bestScore = score
        bestEs = esTok
      }
    }

    if (bestEs) {
      occEn.push([enTok.start, enTok.end])
      occEs.push([bestEs.start, bestEs.end])
      matched.push({
        enStart: enTok.start,
        en: enTok.text,
        es: bestEs.text,
      })
    }
  }

  matched.sort((a, b) => a.enStart - b.enStart)
  return matched.map<AlignedChunkPair>((m) => [m.en, m.es])
}
