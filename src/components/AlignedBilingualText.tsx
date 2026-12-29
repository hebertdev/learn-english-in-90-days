import type { SentenceAlignment } from '../data/alignments/types'
import { useInteractiveAlignment } from '../hooks/useInteractiveAlignment'
import type { VocabularyItem } from '../types/curriculum'

interface AlignedBilingualPairProps {
  en: string
  es: string
  showEs: boolean
  alignment?: SentenceAlignment
  glossary?: VocabularyItem[]
  enClassName?: string
  esClassName?: string
  stopPropagation?: boolean
  surface?: 'default' | 'selected'
}

export function AlignedBilingualPair({
  en,
  es,
  showEs,
  alignment,
  glossary,
  enClassName = 'text-base font-medium text-ink',
  esClassName = 'border-l-2 border-line-strong pl-2.5 text-xs text-muted',
  stopPropagation = false,
  surface = 'default',
}: AlignedBilingualPairProps) {
  const { enNode, esNode } = useInteractiveAlignment({
    en,
    es,
    enabled: showEs,
    alignment,
    glossary,
    stopPropagation,
    surface,
  })

  return (
    <>
      <p lang="en" className={enClassName}>
        {enNode}
      </p>
      {showEs && es && <p className={esClassName}>{esNode}</p>}
    </>
  )
}
