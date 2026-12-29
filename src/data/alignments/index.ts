import { extraWeek1Alignments } from './extraWeek1'
import { extraWeek2Alignments } from './extraWeek2'
import { extraWeek3Alignments } from './extraWeek3'
import { extraWeek4Alignments } from './extraWeek4'
import { extraWeek5Alignments } from './extraWeek5'
import { extraWeek6Alignments } from './extraWeek6'
import { extraWeek7Alignments } from './extraWeek7'
import { extraWeek8Alignments } from './extraWeek8'
import { extraWeek9Alignments } from './extraWeek9'
import { extraWeek10Alignments } from './extraWeek10'
import { extraWeek11Alignments } from './extraWeek11'
import { extraWeek12Alignments } from './extraWeek12'
import { extraWeek13Alignments } from './extraWeek13'
import { hashSentencePair } from './hash'
import type { SentenceAlignment } from './types'
import { week1Alignments } from './week1'
import { week2Alignments } from './week2'
import { week3Alignments } from './week3'
import { week4Alignments } from './week4'
import { week5Alignments } from './week5'
import { week6Alignments } from './week6'
import { week7Alignments } from './week7'
import { week8Alignments } from './week8'
import { week9Alignments } from './week9'
import { week10Alignments } from './week10'
import { week11Alignments } from './week11'
import { week12Alignments } from './week12'
import { week13Alignments } from './week13'

export type { AlignedChunkPair, SentenceAlignment } from './types'

export const READING_ALIGNMENTS_BY_DAY: Record<number, SentenceAlignment[]> = {
  ...week1Alignments,
  ...week2Alignments,
  ...week3Alignments,
  ...week4Alignments,
  ...week5Alignments,
  ...week6Alignments,
  ...week7Alignments,
  ...week8Alignments,
  ...week9Alignments,
  ...week10Alignments,
  ...week11Alignments,
  ...week12Alignments,
  ...week13Alignments,
}

const EXTRA_ALIGNMENTS_BY_HASH: Record<string, SentenceAlignment> = {
  ...extraWeek1Alignments,
  ...extraWeek2Alignments,
  ...extraWeek3Alignments,
  ...extraWeek4Alignments,
  ...extraWeek5Alignments,
  ...extraWeek6Alignments,
  ...extraWeek7Alignments,
  ...extraWeek8Alignments,
  ...extraWeek9Alignments,
  ...extraWeek10Alignments,
  ...extraWeek11Alignments,
  ...extraWeek12Alignments,
  ...extraWeek13Alignments,
}

export function findSentenceAlignment(
  en: string,
  es: string,
): SentenceAlignment | undefined {
  if (!en.trim() || !es.trim()) return undefined
  const pairs = EXTRA_ALIGNMENTS_BY_HASH[hashSentencePair(en, es)]
  return pairs && pairs.length > 0 ? pairs : undefined
}

let cachedLexicon: Map<string, Set<string>> | null = null

function stripAccentsLower(str: string): string {
  return str
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
}

/**
 * Lazily builds a domain-specific EN -> ES chunk lexicon from all precomputed
 * curriculum alignments. Used by the automatic runtime fallback aligner for
 * dynamic sentences (e.g., Gemini AI extra practice dialogues & quizzes).
 */
export function getBilingualLexicon(): Map<string, Set<string>> {
  if (cachedLexicon) return cachedLexicon

  const lex = new Map<string, Set<string>>()
  const ingest = (pairs: SentenceAlignment) => {
    for (const [en, es] of pairs) {
      const enKey = stripAccentsLower(en)
      const esVal = es.trim()
      if (!enKey || !esVal) continue
      let bucket = lex.get(enKey)
      if (!bucket) {
        bucket = new Set<string>()
        lex.set(enKey, bucket)
      }
      bucket.add(esVal)
    }
  }

  for (const daySentences of Object.values(READING_ALIGNMENTS_BY_DAY)) {
    for (const pairs of daySentences) {
      ingest(pairs)
    }
  }
  for (const pairs of Object.values(EXTRA_ALIGNMENTS_BY_HASH)) {
    ingest(pairs)
  }

  cachedLexicon = lex
  return lex
}
