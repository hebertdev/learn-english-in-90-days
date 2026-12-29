import type { VocabularyItem } from '../types/curriculum'

export interface AlignedSegment {
  text: string
  item?: VocabularyItem
}

const SPANISH_STOPWORDS = new Set([
  'el',
  'la',
  'los',
  'las',
  'un',
  'una',
  'unos',
  'unas',
  'de',
  'del',
  'en',
  'a',
  'al',
  'con',
  'por',
  'para',
  'sin',
  'sobre',
  'entre',
  'y',
  'o',
  'u',
  'que',
  'se',
  'su',
  'sus',
  'mi',
  'mis',
  'tu',
  'tus',
  'es',
  'son',
  'ser',
  'estar',
  'lo',
  'le',
  'les',
  'me',
  'te',
  'nos',
  'muy',
  'mas',
  'algo',
  'como',
  'cuando',
  'donde',
])

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

/**
 * Strips accents while preserving exact 1-to-1 character indices with the original string.
 */
function stripAccents1to1(input: string): string {
  const map: Record<string, string> = {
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
  let out = ''
  for (let i = 0; i < input.length; i++) {
    const ch = input[i]
    out += map[ch] ?? ch.toLowerCase()
  }
  return out
}

function spanishStem(word: string): string {
  return word.replace(
    /(arse|erse|irse|andose|iendose|ando|iendo|ado|ido|ables|ibles|able|ible|ico|ica|icos|icas|ar|er|ir|es|os|as|o|a|e|s)$/,
    '',
  )
}

/**
 * Builds stem variants including common Spanish e->ie and o->ue vowel diphthongizations
 * (e.g. despertar -> despiert-, hervir -> hierv-, tropezar -> tropiez-, revolver -> revuelv-).
 */
function buildStemPattern(word: string): string {
  const stem = spanishStem(word)
  if (stem.length < 3) return escapeRegex(word)

  const variants = new Set<string>([stem])

  const lastE = stem.lastIndexOf('e')
  if (lastE > 0) {
    variants.add(`${stem.slice(0, lastE)}ie${stem.slice(lastE + 1)}`)
  }
  const lastO = stem.lastIndexOf('o')
  if (lastO > 0) {
    variants.add(`${stem.slice(0, lastO)}ue${stem.slice(lastO + 1)}`)
  }

  return `(?:${Array.from(variants).map(escapeRegex).join('|')})[a-z]*`
}

function findMatchInNormalized(
  esNorm: string,
  pattern: string,
  occupied: Array<[number, number]>,
): [number, number] | null {
  const regex = new RegExp(`(?<![a-z])${pattern}(?![a-z])`, 'g')
  let match: RegExpExecArray | null
  while ((match = regex.exec(esNorm)) !== null) {
    const start = match.index
    const end = start + match[0].length
    const overlaps = occupied.some(([s, e]) => start < e && end > s)
    if (!overlaps) {
      return [start, end]
    }
  }
  return null
}

function findSpanishSpanForItem(
  esNorm: string,
  item: VocabularyItem,
  occupied: Array<[number, number]>,
): [number, number] | null {
  const alternatives = item.translation
    .split(/[/,;()]/)
    .map((part) => part.trim())
    .filter((part) => part.length >= 2)

  // Also allow matching the English loanword itself if kept in Spanish (e.g. laptop, endpoints, PR)
  const candidates = [...alternatives, item.term.trim()]

  // Pass 1: Exact normalized phrase match
  for (const cand of candidates) {
    const norm = stripAccents1to1(cand).replace(/\s+/g, ' ').trim()
    if (norm.length < 2) continue
    const found = findMatchInNormalized(esNorm, escapeRegex(norm), occupied)
    if (found) return found
  }

  // Pass 2: Full phrase match with Spanish inflection / stem-change tolerance
  for (const cand of candidates) {
    const words = stripAccents1to1(cand)
      .split(/[\s-]+/)
      .filter(Boolean)
    if (words.length === 0) continue
    const pat = words.map((w) => buildStemPattern(w)).join('[\\s-]+')
    const found = findMatchInNormalized(esNorm, pat, occupied)
    if (found) return found
  }

  // Pass 3: Significant individual word stem match (e.g. "carrera profesional" -> "carrera")
  for (const cand of candidates) {
    const words = stripAccents1to1(cand)
      .split(/[\s-]+/)
      .filter((w) => w.length >= 3 && !SPANISH_STOPWORDS.has(w))
      .sort((a, b) => b.length - a.length)

    for (const w of words) {
      const stem = spanishStem(w)
      if (stem.length < 3) continue
      const found = findMatchInNormalized(esNorm, buildStemPattern(w), occupied)
      if (found) return found
    }
  }

  return null
}

/**
 * Aligns glossary items that appear in an English sentence to their corresponding
 * Spanish words/phrases inside the sentence's Spanish translation.
 */
export function alignSpanishSentenceToGlossary(
  esSentence: string,
  sentenceGlossaryItems: VocabularyItem[],
): AlignedSegment[] {
  if (!esSentence || sentenceGlossaryItems.length === 0) {
    return [{ text: esSentence }]
  }

  const esNorm = stripAccents1to1(esSentence)
  const occupied: Array<[number, number]> = []
  const matches: Array<{ start: number; end: number; item: VocabularyItem }> = []

  // Match longer translations/terms first so multi-word phrases win over single words
  const ordered = [...sentenceGlossaryItems].sort(
    (a, b) => b.translation.length - a.translation.length,
  )

  for (const item of ordered) {
    const span = findSpanishSpanForItem(esNorm, item, occupied)
    if (span) {
      occupied.push(span)
      matches.push({ start: span[0], end: span[1], item })
    }
  }

  if (matches.length === 0) {
    return [{ text: esSentence }]
  }

  matches.sort((a, b) => a.start - b.start)

  const segments: AlignedSegment[] = []
  let cursor = 0
  for (const m of matches) {
    if (m.start > cursor) {
      segments.push({ text: esSentence.slice(cursor, m.start) })
    }
    segments.push({ text: esSentence.slice(m.start, m.end), item: m.item })
    cursor = m.end
  }
  if (cursor < esSentence.length) {
    segments.push({ text: esSentence.slice(cursor) })
  }

  return segments
}
