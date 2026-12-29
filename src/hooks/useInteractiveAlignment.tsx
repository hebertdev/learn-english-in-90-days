import { Fragment, useMemo, useState, type ReactNode } from 'react'
import type { SentenceAlignment } from '../data/alignments/types'
import type { VocabularyItem } from '../types/curriculum'
import {
  buildAlignedSentenceRender,
  type RenderedChunkSegment,
} from '../utils/sentenceChunkAlign'

export interface UseInteractiveAlignmentOptions {
  en: string
  es: string
  enabled: boolean
  alignment?: SentenceAlignment
  glossary?: VocabularyItem[]
  /** Set true inside clickable containers (like flashcards) so tapping a word doesn't trigger parent onClick */
  stopPropagation?: boolean
  /** Use 'selected' when rendered inside a `bg-selected` card so hover states stay clearly visible */
  surface?: 'default' | 'selected'
}

export interface InteractiveAlignmentResult {
  enNode: ReactNode
  esNode: ReactNode
  hasPairs: boolean
  clearPin: () => void
}

export function useInteractiveAlignment({
  en,
  es,
  enabled,
  alignment,
  glossary = [],
  stopPropagation = false,
  surface = 'default',
}: UseInteractiveAlignmentOptions): InteractiveAlignmentResult {
  const pairKey = `${en}\u0000${es}`
  const [hovered, setHovered] = useState<{ key: string; pairIndex: number } | null>(null)
  const [pinned, setPinned] = useState<{ key: string; pairIndex: number } | null>(null)

  const hoveredPair = enabled && hovered?.key === pairKey ? hovered.pairIndex : null
  const pinnedPair = enabled && pinned?.key === pairKey ? pinned.pairIndex : null
  const activePair = hoveredPair ?? pinnedPair

  const rendered = useMemo(() => {
    if (!enabled || !es.trim()) return null
    return buildAlignedSentenceRender(en, es, alignment, glossary)
  }, [enabled, en, es, alignment, glossary])

  const clearPin = () => {
    setHovered(null)
    setPinned(null)
  }

  if (!enabled || !rendered || rendered.pairMeta.length === 0) {
    return {
      enNode: en,
      esNode: es,
      hasPairs: false,
      clearPin,
    }
  }

  const renderSegments = (segments: RenderedChunkSegment[], lang: 'en' | 'es'): ReactNode =>
    segments.map((seg, i) => {
      if (seg.pairIndex === undefined) {
        return <Fragment key={i}>{seg.text}</Fragment>
      }

      const pairIdx = seg.pairIndex
      const meta = rendered.pairMeta[pairIdx]
      const isHighlighted = activePair === pairIdx
      const isGlossary = Boolean(seg.glossaryItem)

      const tooltip = meta
        ? seg.glossaryItem
          ? `${meta.en} ↔ ${meta.es} (${seg.glossaryItem.pronunciation})`
          : `${meta.en} ↔ ${meta.es}`
        : undefined

      let styleClass: string
      if (isHighlighted) {
        styleClass = isGlossary
          ? 'bg-primary font-semibold text-on-primary underline decoration-on-primary/80 decoration-dotted underline-offset-4'
          : 'bg-primary font-medium text-on-primary'
      } else if (isGlossary) {
        styleClass =
          surface === 'selected'
            ? 'bg-surface/80 font-medium text-ink underline decoration-accent/70 decoration-dotted underline-offset-4 hover:bg-primary/20'
            : lang === 'en'
              ? 'bg-selected font-medium text-selected-ink underline decoration-accent/70 decoration-dotted underline-offset-4 hover:bg-surface-hover'
              : 'bg-selected/70 font-medium text-ink underline decoration-accent/60 decoration-dotted underline-offset-4 hover:bg-surface-hover'
      } else {
        styleClass =
          surface === 'selected'
            ? 'hover:bg-primary/20 hover:text-ink'
            : 'hover:bg-selected hover:text-selected-ink'
      }

      return (
        <button
          key={i}
          type="button"
          onMouseEnter={() => setHovered({ key: pairKey, pairIndex: pairIdx })}
          onMouseLeave={() =>
            setHovered((curr) =>
              curr?.key === pairKey && curr.pairIndex === pairIdx ? null : curr,
            )
          }
          onClick={(e) => {
            if (stopPropagation) e.stopPropagation()
            setPinned((curr) =>
              curr?.key === pairKey && curr.pairIndex === pairIdx
                ? null
                : { key: pairKey, pairIndex: pairIdx },
            )
          }}
          title={tooltip}
          className={`inline cursor-pointer rounded px-0.5 py-0.5 text-left transition-colors duration-150 ${styleClass}`}
        >
          {seg.text}
        </button>
      )
    })

  return {
    enNode: renderSegments(rendered.enSegments, 'en'),
    esNode: renderSegments(rendered.esSegments, 'es'),
    hasPairs: true,
    clearPin,
  }
}
