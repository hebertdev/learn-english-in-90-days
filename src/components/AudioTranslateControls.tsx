import { useState } from 'react'
import { Languages, Volume2 } from 'lucide-react'
import type { SentenceAlignment } from '../data/alignments/types'
import type { SpeechSynthesisController } from '../hooks/useSpeechSynthesis'
import type { VocabularyItem } from '../types/curriculum'
import { useInteractiveAlignment } from '../hooks/useInteractiveAlignment'

interface SpeakButtonProps {
  text: string
  tts: SpeechSynthesisController
  ttsId: string
  label?: string
  title?: string
  compact?: boolean
}

export function SpeakButton({
  text,
  tts,
  ttsId,
  label,
  title = 'Escuchar en inglés (voz nativa)',
  compact = false,
}: SpeakButtonProps) {
  const isPlaying = tts.activeId === ttsId
  const cleanSpeakText = text.replace(/_{2,}/g, ' blank ')

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation()
        tts.speak(cleanSpeakText, ttsId)
      }}
      title={title}
      aria-label={label ?? title}
      className={`inline-flex shrink-0 items-center justify-center gap-1 rounded-md border transition-colors ${
        compact ? 'min-h-[28px] px-2 py-1 text-[11px]' : 'min-h-[34px] px-2.5 py-1.5 text-xs'
      } ${
        isPlaying
          ? 'border-primary bg-primary text-on-primary'
          : 'border-line bg-raised text-icon hover:border-line-strong hover:bg-surface-hover hover:text-ink'
      }`}
    >
      <Volume2 strokeWidth={1.75} className={compact ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
      {label && <span>{label}</span>}
    </button>
  )
}

interface TranslateToggleProps {
  translationEs: string
  defaultVisible?: boolean
  forceVisible?: boolean
  compact?: boolean
  className?: string
}

export function TranslateToggle({
  translationEs,
  defaultVisible = false,
  forceVisible,
  compact = false,
  className = '',
}: TranslateToggleProps) {
  const [localVisible, setLocalVisible] = useState(defaultVisible)
  const visible = forceVisible !== undefined ? forceVisible || localVisible : localVisible

  return (
    <div className={className}>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          setLocalVisible((v) => !v)
        }}
        title={visible ? 'Ocultar traducción' : 'Ver traducción al español'}
        className={`inline-flex items-center gap-1 rounded-md border transition-colors ${
          compact ? 'min-h-[28px] px-2 py-1 text-[11px]' : 'min-h-[34px] px-2.5 py-1.5 text-xs'
        } ${
          visible
            ? 'border-warning/45 bg-warning/15 text-warning'
            : 'border-line bg-raised text-muted hover:border-line-strong hover:text-ink'
        }`}
      >
        <Languages strokeWidth={1.75} className={compact ? 'h-3.5 w-3.5' : 'h-4 w-4'} />
        <span>{visible ? 'Ocultar ES' : 'Ver ES'}</span>
      </button>

      {visible && (
        <p className="mt-1.5 border-l-2 border-warning/50 pl-2.5 text-xs leading-relaxed text-muted">
          {translationEs}
        </p>
      )}
    </div>
  )
}

interface EnglishLineWithControlsProps {
  speechText?: string
  speechTitle?: string
  en: string
  es: string
  tts: SpeechSynthesisController
  ttsId: string
  forceShowTranslation?: boolean
  textClassName?: string
  prefix?: string
  compact?: boolean
  alignment?: SentenceAlignment
  glossary?: VocabularyItem[]
  surface?: 'default' | 'selected'
}

export function EnglishLineWithControls({
  en,
  speechText = en,
  speechTitle,
  es,
  tts,
  ttsId,
  forceShowTranslation = false,
  textClassName = 'text-xs text-ink',
  prefix,
  compact = false,
  alignment,
  glossary,
  surface = 'default',
}: EnglishLineWithControlsProps) {
  const [localOverride, setLocalOverride] = useState<{
    forceValue: boolean
    visible: boolean
  } | null>(null)
  const hasEs = es.trim().length > 0
  const isEsVisible =
    hasEs &&
    (localOverride && localOverride.forceValue === forceShowTranslation
      ? localOverride.visible
      : forceShowTranslation)

  const { enNode, esNode, clearPin } = useInteractiveAlignment({
    en,
    es,
    enabled: isEsVisible,
    alignment,
    glossary,
    surface,
  })

  return (
    <div className="space-y-1.5">
      <div className="flex items-start justify-between gap-2">
        <div className="flex min-w-0 flex-1 items-start gap-2">
          {speechText && (
            <SpeakButton text={speechText} title={speechTitle} tts={tts} ttsId={ttsId} compact={compact} />
          )}
          <p className={`min-w-0 flex-1 leading-relaxed ${textClassName}`}>
            {prefix && <span className="mr-1 font-semibold text-muted">{prefix}</span>}
            {isEsVisible ? enNode : en}
          </p>
        </div>

        {hasEs && (
          <button
            type="button"
            onClick={() => {
              const nextVisible = !isEsVisible
              setLocalOverride({ forceValue: forceShowTranslation, visible: nextVisible })
              if (!nextVisible) clearPin()
            }}
            title={isEsVisible ? 'Ocultar traducción' : 'Ver traducción al español'}
            className={`inline-flex min-h-[28px] shrink-0 items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium transition-colors ${
              isEsVisible
                ? 'border-warning/45 bg-warning/15 text-warning'
                : 'border-line bg-raised text-muted hover:border-line-strong hover:text-ink'
            }`}
          >
            <Languages strokeWidth={1.75} className="h-3.5 w-3.5" />
            <span>ES</span>
          </button>
        )}
      </div>

      {isEsVisible && (
        <p className="ml-9 border-l-2 border-line-strong pl-2.5 text-xs leading-relaxed text-muted">
          {esNode}
        </p>
      )}
    </div>
  )
}
