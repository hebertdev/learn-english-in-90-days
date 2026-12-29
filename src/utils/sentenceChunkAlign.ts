import { findSentenceAlignment, getBilingualLexicon } from '../data/alignments'
import type { SentenceAlignment } from '../data/alignments/types'
import type { VocabularyItem } from '../types/curriculum'
import { autoAlignSentencePair } from './autoAlign'
import { alignSpanishSentenceToGlossary } from './spanishGlossaryAlign'

export interface RenderedChunkSegment {
  text: string
  pairIndex?: number
  glossaryItem?: VocabularyItem
}

export interface AlignedSentenceRender {
  enSegments: RenderedChunkSegment[]
  esSegments: RenderedChunkSegment[]
  pairMeta: Array<{ en: string; es: string; glossaryItem?: VocabularyItem }>
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function isWordChar(ch: string | undefined): boolean {
  if (!ch) return false
  return /[\p{L}\p{N}]/u.test(ch)
}

function findNonOverlappingSpan(
  text: string,
  sub: string,
  occupied: Array<[number, number]>,
  startFrom = 0,
): [number, number] | null {
  if (!sub) return null

  const variants: Array<[string, string]> = [
    [text, sub],
    [text.toLowerCase(), sub.toLowerCase()],
  ]

  for (const [hay, needle] of variants) {
    const origins = startFrom > 0 ? [startFrom, 0] : [0]
    for (const origin of origins) {
      let idx = origin
      while (idx <= hay.length - needle.length) {
        const pos = hay.indexOf(needle, idx)
        if (pos === -1) break
        const end = pos + needle.length
        const leftOk =
          pos === 0 || !isWordChar(needle[0]) || !isWordChar(hay[pos - 1])
        const rightOk =
          end === hay.length ||
          !isWordChar(needle[needle.length - 1]) ||
          !isWordChar(hay[end])
        const overlaps = occupied.some(([s, e]) => pos < e && end > s)
        if (leftOk && rightOk && !overlaps) {
          return [pos, end]
        }
        idx = pos + 1
      }
    }
  }

  return null
}

function buildSegmentsFromSpans(
  text: string,
  spans: Array<{ start: number; end: number; pairIndex: number; glossaryItem?: VocabularyItem }>,
): RenderedChunkSegment[] {
  if (spans.length === 0) return [{ text }]
  const ordered = [...spans].sort((a, b) => a.start - b.start)
  const segments: RenderedChunkSegment[] = []
  let cursor = 0
  for (const sp of ordered) {
    if (sp.start > cursor) {
      segments.push({ text: text.slice(cursor, sp.start) })
    }
    segments.push({
      text: text.slice(sp.start, sp.end),
      pairIndex: sp.pairIndex,
      glossaryItem: sp.glossaryItem,
    })
    cursor = sp.end
  }
  if (cursor < text.length) {
    segments.push({ text: text.slice(cursor) })
  }
  return segments
}

function matchGlossaryItem(chunkEn: string, glossary: VocabularyItem[]): VocabularyItem | undefined {
  const lower = chunkEn.trim().toLowerCase()
  const exact = glossary.find((g) => g.term.toLowerCase() === lower)
  if (exact) return exact
  // Check if a glossary term appears inside this chunk on word boundaries (prefer longest)
  const sorted = [...glossary].sort((a, b) => b.term.length - a.term.length)
  for (const item of sorted) {
    const rx = new RegExp(`\\b${escapeRegex(item.term)}\\b`, 'i')
    if (rx.test(chunkEn)) return item
  }
  return undefined
}

/**
 * Resolves exact precomputed [en, es] chunk pairs onto both sentences independently,
 * preserving exact original text, punctuation, accents, and reordered Spanish syntax.
 * Falls back cleanly to glossary alignment if precomputed pairs are unavailable.
 */
export function buildAlignedSentenceRender(
  enSentence: string,
  esSentence: string,
  pairs: SentenceAlignment | undefined,
  glossary: VocabularyItem[] = [],
): AlignedSentenceRender {
  let resolvedPairs = pairs && pairs.length > 0 ? pairs : findSentenceAlignment(enSentence, esSentence)

  if (!resolvedPairs || resolvedPairs.length === 0) {
    const autoPairs = autoAlignSentencePair(
      enSentence,
      esSentence,
      getBilingualLexicon(),
      glossary,
    )
    if (autoPairs.length > 0) {
      resolvedPairs = autoPairs
    }
  }

  if (!resolvedPairs || resolvedPairs.length === 0) {
    // Fallback to glossary-only alignment
    const glossaryItemsInEn = glossary.filter((g) =>
      new RegExp(`\\b${escapeRegex(g.term)}\\b`, 'i').test(enSentence),
    )
    const esFallback = alignSpanishSentenceToGlossary(esSentence, glossaryItemsInEn).map(
      (seg) => ({ text: seg.text, glossaryItem: seg.item }),
    )
    return {
      enSegments: [{ text: enSentence }],
      esSegments: esFallback,
      pairMeta: [],
    }
  }

  const occEn: Array<[number, number]> = []
  const occEs: Array<[number, number]> = []
  const enSpans: Array<{
    start: number
    end: number
    pairIndex: number
    glossaryItem?: VocabularyItem
  }> = []
  const esSpans: Array<{
    start: number
    end: number
    pairIndex: number
    glossaryItem?: VocabularyItem
  }> = []
  const pairMeta: Array<{ en: string; es: string; glossaryItem?: VocabularyItem }> = []

  let enCursor = 0
  let pairIndex = 0

  const applyPairs = (pairList: SentenceAlignment) => {
    for (const pair of pairList) {
      if (!Array.isArray(pair) || pair.length < 2) continue
      const [pEn, pEs] = pair
      if (typeof pEn !== 'string' || typeof pEs !== 'string') continue
      const spanEn = findNonOverlappingSpan(enSentence, pEn, occEn, enCursor)
      const spanEs = findNonOverlappingSpan(esSentence, pEs, occEs, 0)
      if (!spanEn || !spanEs) continue

      const exactEn = enSentence.slice(spanEn[0], spanEn[1])
      const exactEs = esSentence.slice(spanEs[0], spanEs[1])
      const glossaryItem = matchGlossaryItem(exactEn, glossary)

      occEn.push(spanEn)
      occEs.push(spanEs)
      enCursor = Math.max(enCursor, spanEn[1])

      enSpans.push({ start: spanEn[0], end: spanEn[1], pairIndex, glossaryItem })
      esSpans.push({ start: spanEs[0], end: spanEs[1], pairIndex, glossaryItem })
      pairMeta.push({ en: exactEn, es: exactEs, glossaryItem })
      pairIndex += 1
    }
  }

  applyPairs(resolvedPairs)

  // If caller-provided pairs (e.g. from AI) yielded 0 valid matches, fall back to automatic aligner
  if (pairMeta.length === 0 && pairs && pairs.length > 0) {
    const autoPairs = autoAlignSentencePair(
      enSentence,
      esSentence,
      getBilingualLexicon(),
      glossary,
    )
    if (autoPairs.length > 0) {
      applyPairs(autoPairs)
    }
  }

  return {
    enSegments: buildSegmentsFromSpans(enSentence, enSpans),
    esSegments: buildSegmentsFromSpans(esSentence, esSpans),
    pairMeta,
  }
}
