import { Fragment, useMemo, useState } from 'react'
import {
  BookOpen,
  Eye,
  EyeOff,
  Languages,
  Play,
  Square,
  Volume2,
  X,
} from 'lucide-react'
import { READING_ALIGNMENTS_BY_DAY } from '../../data/alignments'
import type { DayLesson, VocabularyItem } from '../../types/curriculum'
import type { SpeechRate, SpeechSynthesisController } from '../../hooks/useSpeechSynthesis'
import { buildAlignedSentenceRender } from '../../utils/sentenceChunkAlign'
import { AlignedBilingualPair } from '../AlignedBilingualText'
import { SpeakButton } from '../AudioTranslateControls'

interface Block1InputProps {
  lesson: DayLesson
  tts: SpeechSynthesisController
  compactSurvival?: boolean
}

interface ChunkPointer {
  sentenceIdx: number
  pairIndex: number
}

const RATES: SpeechRate[] = [0.7, 0.85, 1.0]

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

export function Block1Input({
  lesson,
  tts,
  compactSurvival = false,
}: Block1InputProps) {
  const [showTranslation, setShowTranslation] = useState(false)
  const [sentenceEsOverrides, setSentenceEsOverrides] = useState<Record<number, boolean>>({})
  const [selectedWord, setSelectedWord] = useState<VocabularyItem | null>(null)
  const [hoveredSidebarWord, setHoveredSidebarWord] = useState<VocabularyItem | null>(null)
  const [hoveredChunk, setHoveredChunk] = useState<ChunkPointer | null>(null)
  const [pinnedChunk, setPinnedChunk] = useState<ChunkPointer | null>(null)

  const activeChunk = hoveredChunk ?? pinnedChunk
  const activeWord = hoveredSidebarWord ?? selectedWord

  const wordCount = useMemo(() => {
    const fullText = lesson.reading.sentences.map((s) => s.en).join(' ')
    return fullText.trim().split(/\s+/).filter(Boolean).length
  }, [lesson.reading.sentences])

  const glossaryRegex = useMemo(() => {
    if (lesson.reading.glossary.length === 0) return null
    const sorted = [...lesson.reading.glossary]
      .sort((a, b) => b.term.length - a.term.length)
      .map((item) => escapeRegex(item.term))
    return new RegExp(`\\b(${sorted.join('|')})\\b`, 'gi')
  }, [lesson.reading.glossary])

  const glossaryLookup = useMemo(() => {
    const map = new Map<string, VocabularyItem>()
    for (const item of lesson.reading.glossary) {
      map.set(item.term.toLowerCase(), item)
    }
    return map
  }, [lesson.reading.glossary])

  const alignedSentences = useMemo(() => {
    const dayAlignments = READING_ALIGNMENTS_BY_DAY[lesson.dayId] ?? []
    return lesson.reading.sentences.map((sentence, idx) =>
      buildAlignedSentenceRender(
        sentence.en,
        sentence.es,
        dayAlignments[idx],
        lesson.reading.glossary,
      ),
    )
  }, [lesson.dayId, lesson.reading.sentences, lesson.reading.glossary])

  const handlePlayAll = () => {
    const items = lesson.reading.sentences.map((s, idx) => ({
      id: `day-${lesson.dayId}-sent-${idx}`,
      text: s.en,
    }))
    tts.speakSequence(items)
  }

  /** Clean English-only renderer when Spanish translation is hidden (glossary terms only) */
  const renderGlossaryOnlyEnglish = (sentence: string) => {
    if (!glossaryRegex) return sentence
    const parts = sentence.split(glossaryRegex)
    return parts.map((part, i) => {
      const match = glossaryLookup.get(part.toLowerCase())
      if (!match) {
        return <Fragment key={i}>{part}</Fragment>
      }
      const isActive = activeWord?.term.toLowerCase() === match.term.toLowerCase()
      return (
        <button
          key={i}
          type="button"
          onClick={() => setSelectedWord(match)}
          onMouseEnter={() => {
            setHoveredSidebarWord(match)
            setSelectedWord(match)
          }}
          onMouseLeave={() =>
            setHoveredSidebarWord((curr) => (curr?.term === match.term ? null : curr))
          }
          title={`${match.term} → ${match.translation}`}
          className={`mx-0.5 inline rounded px-1 py-0.5 text-left font-medium underline decoration-dotted underline-offset-4 transition-colors duration-150 ${
            isActive
              ? 'bg-primary text-on-primary decoration-on-primary/80'
              : 'bg-selected text-selected-ink decoration-accent/70 hover:bg-surface-hover'
          }`}
        >
          {part}
        </button>
      )
    })
  }

  /** Full-sentence aligned chunk renderer (EN or ES) when Spanish translation is visible */
  const renderAlignedChunks = (sentenceIdx: number, lang: 'en' | 'es') => {
    const rendered = alignedSentences[sentenceIdx]
    if (!rendered) return null
    const segments = lang === 'en' ? rendered.enSegments : rendered.esSegments

    return segments.map((seg, i) => {
      if (seg.pairIndex === undefined) {
        if (seg.glossaryItem) {
          const item = seg.glossaryItem
          const isGlossActive =
            !hoveredChunk && activeWord?.term.toLowerCase() === item.term.toLowerCase()
          return (
            <button
              key={i}
              type="button"
              onClick={() => setSelectedWord(item)}
              onMouseEnter={() => {
                setHoveredSidebarWord(item)
                setSelectedWord(item)
              }}
              onMouseLeave={() =>
                setHoveredSidebarWord((curr) => (curr?.term === item.term ? null : curr))
              }
              title={`${item.term} → ${item.translation}`}
              className={`inline rounded px-1 py-0.5 text-left underline decoration-dotted underline-offset-4 transition-colors duration-150 ${
                isGlossActive
                  ? 'bg-primary font-semibold text-on-primary decoration-on-primary/80'
                  : 'bg-selected/70 font-medium text-ink decoration-accent/60 hover:bg-surface-hover'
              }`}
            >
              {seg.text}
            </button>
          )
        }
        return <Fragment key={i}>{seg.text}</Fragment>
      }

      const pairIdx = seg.pairIndex
      const meta = rendered.pairMeta[pairIdx]
      const isChunkHighlighted =
        activeChunk?.sentenceIdx === sentenceIdx && activeChunk.pairIndex === pairIdx
      const isGlossarySidebarMatch =
        !hoveredChunk &&
        Boolean(seg.glossaryItem) &&
        activeWord?.term.toLowerCase() === seg.glossaryItem?.term.toLowerCase()
      const isHighlighted = isChunkHighlighted || isGlossarySidebarMatch
      const isGlossary = Boolean(seg.glossaryItem)

      const tooltip = meta
        ? seg.glossaryItem
          ? `${meta.en} ↔ ${meta.es} (${seg.glossaryItem.pronunciation})`
          : `${meta.en} ↔ ${meta.es}`
        : undefined

      const handleEnter = () => {
        setHoveredChunk({ sentenceIdx, pairIndex: pairIdx })
        if (seg.glossaryItem) {
          setSelectedWord(seg.glossaryItem)
        }
      }

      const handleLeave = () => {
        setHoveredChunk((curr) =>
          curr?.sentenceIdx === sentenceIdx && curr.pairIndex === pairIdx ? null : curr,
        )
      }

      const handleClick = () => {
        setPinnedChunk((curr) =>
          curr?.sentenceIdx === sentenceIdx && curr.pairIndex === pairIdx
            ? null
            : { sentenceIdx, pairIndex: pairIdx },
        )
        if (seg.glossaryItem) {
          setSelectedWord(seg.glossaryItem)
        }
      }

      let styleClass: string
      if (isHighlighted) {
        styleClass = isGlossary
          ? 'bg-primary font-semibold text-on-primary underline decoration-on-primary/80 decoration-dotted underline-offset-4'
          : 'bg-primary font-medium text-on-primary'
      } else if (isGlossary) {
        styleClass =
          lang === 'en'
            ? 'bg-selected font-medium text-selected-ink underline decoration-accent/70 decoration-dotted underline-offset-4 hover:bg-surface-hover'
            : 'bg-selected/70 font-medium text-ink underline decoration-accent/60 decoration-dotted underline-offset-4 hover:bg-surface-hover'
      } else {
        styleClass = 'hover:bg-selected hover:text-selected-ink'
      }

      return (
        <button
          key={i}
          type="button"
          onMouseEnter={handleEnter}
          onMouseLeave={handleLeave}
          onClick={handleClick}
          title={tooltip}
          className={`inline cursor-pointer rounded px-0.5 py-0.5 text-left transition-colors duration-150 ${styleClass}`}
        >
          {seg.text}
        </button>
      )
    })
  }

  return (
    <div className="space-y-4">
      {/* Audio Controls Bar */}
      <div className="listen rounded-2xl border border-line bg-surface p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {tts.isSpeaking ? (
              <button
                type="button"
                onClick={tts.stop}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-danger/50 bg-danger/15 px-4 text-xs font-semibold text-danger transition-colors hover:bg-danger/25"
              >
                <Square strokeWidth={1.75} className="h-3.5 w-3.5 fill-current" />
                Detener audio
              </button>
            ) : (
              <button
                type="button"
                onClick={handlePlayAll}
                disabled={!tts.isSupported}
                className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-xs font-semibold text-on-primary transition-colors hover:bg-primary-hover active:bg-primary-pressed disabled:cursor-not-allowed disabled:bg-raised disabled:text-disabled"
              >
                <Play strokeWidth={1.75} className="h-3.5 w-3.5 fill-current" />
                Escuchar texto completo
              </button>
            )}

            {/* Speed Controls */}
            <div className="flex h-10 items-center gap-1 rounded-lg border border-line bg-raised p-1">
              {RATES.map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => tts.setRate(r)}
                  className={`h-full rounded-md px-2.5 font-mono text-xs font-medium tabular-nums transition-colors ${
                    tts.rate === r
                      ? 'bg-nav-active font-semibold text-nav-active-ink'
                      : 'text-muted hover:text-ink'
                  }`}
                >
                  {r.toFixed(2).replace('.00', '.0')}x
                </button>
              ))}
            </div>

            {/* Translation Toggle */}
            <button
              type="button"
              onClick={() => {
                setShowTranslation((v) => !v)
                setSentenceEsOverrides({})
                setPinnedChunk(null)
              }}
              className={`inline-flex h-10 items-center gap-2 rounded-lg border px-3.5 text-xs font-medium transition-colors ${
                showTranslation
                  ? 'border-warning/45 bg-warning/15 text-warning'
                  : 'border-line bg-surface text-ink hover:border-line-strong hover:bg-surface-hover'
              }`}
            >
              {showTranslation ? (
                <>
                  <EyeOff strokeWidth={1.75} className="h-4 w-4" />
                  Ocultar traducción
                </>
              ) : (
                <>
                  <Eye strokeWidth={1.75} className="h-4 w-4 text-icon" />
                  Ver traducción
                </>
              )}
            </button>
          </div>

          {/* Voice Selector */}
          <div className="flex items-center gap-2">
            <Volume2 strokeWidth={1.75} className="h-4 w-4 shrink-0 text-icon" />
            {tts.voices.length > 0 ? (
              <select
                aria-label="Seleccionar voz en inglés"
                value={tts.selectedVoiceURI}
                onChange={(e) => tts.setSelectedVoiceURI(e.target.value)}
                className="h-10 max-w-[240px] truncate rounded-lg border border-line bg-raised px-3 text-xs text-ink outline-none focus:border-focus"
              >
                {tts.voices.map((v) => (
                  <option key={v.voiceURI} value={v.voiceURI}>
                    {v.name} ({v.lang})
                  </option>
                ))}
              </select>
            ) : (
              <span className="text-xs text-muted">Voz en-US predeterminada</span>
            )}
          </div>
        </div>

        {!tts.isSupported && (
          <p className="mt-2.5 text-xs text-warning">
            Tu navegador no soporta Web Speech API (`speechSynthesis`).
          </p>
        )}
      </div>

      {/* Main Reading Card + Active Glossary Inspector */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="space-y-3 rounded-2xl border border-line bg-surface p-5 sm:p-6 lg:col-span-2">
          <div className="hidden flex-wrap items-center justify-between gap-2 border-b border-line pb-3 sm:flex">
            <div>
              <div className="flex items-center gap-2">
                <BookOpen strokeWidth={1.75} className="h-4 w-4 text-accent" />
                <h3 className="font-brand text-base font-bold tracking-[-0.02em] text-ink">
                  {lesson.title}
                </h3>
                <SpeakButton
                  text={lesson.title}
                  tts={tts}
                  ttsId={`day-${lesson.dayId}-title`}
                  compact
                />
              </div>
              <p className="mt-0.5 text-xs text-muted">{lesson.topicEs}</p>
            </div>

            <div className="flex items-center gap-2 font-mono text-xs tabular-nums">
              <span className="rounded-md bg-selected px-2 py-0.5 font-semibold text-selected-ink">
                {lesson.level}
              </span>
              <span className="rounded-md border border-line bg-raised px-2 py-0.5 text-muted">
                {wordCount} palabras
              </span>
            </div>
          </div>

          <p className="hidden text-xs text-muted sm:block">
            Tip Paul Nation: Escucha primero a 0.85x sin traducción. Al activar <strong className="font-semibold text-ink">ES</strong>,
            pasa el cursor (o toca) cualquier palabra o frase para iluminar su equivalente exacto en español e inglés.
          </p>

          <div className="space-y-2.5 pt-1">
            {lesson.reading.sentences.map((sentence, idx) => {
              const sentId = `day-${lesson.dayId}-sent-${idx}`
              const isPlayingThis = tts.activeId === sentId
              const isEsShown = sentenceEsOverrides[idx] ?? showTranslation
              return (
                <div
                  key={idx}
                  className={`group rounded-xl border p-3.5 transition-colors ${
                    isPlayingThis
                      ? 'border-primary bg-selected'
                      : 'border-line bg-raised/50 hover:border-line-strong'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      onClick={() => tts.speak(sentence.en, sentId)}
                      title="Escuchar esta oración"
                      aria-label="Escuchar esta oración"
                      className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                        isPlayingThis
                          ? 'border-primary bg-primary text-on-primary'
                          : 'border-line bg-surface text-icon hover:border-line-strong hover:bg-surface-hover hover:text-ink'
                      }`}
                    >
                      <Volume2 strokeWidth={1.75} className="h-4 w-4" />
                    </button>

                    <div className="min-w-0 flex-1 space-y-1.5">
                      <p className="text-[15px] leading-relaxed text-ink">
                        {isEsShown
                          ? renderAlignedChunks(idx, 'en')
                          : renderGlossaryOnlyEnglish(sentence.en)}
                      </p>
                      {isEsShown && (
                        <p className="border-l-2 border-line-strong pl-2.5 text-xs leading-relaxed text-muted">
                          {renderAlignedChunks(idx, 'es')}
                        </p>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setSentenceEsOverrides((prev) => ({
                          ...prev,
                          [idx]: !isEsShown,
                        }))
                        if (isEsShown && pinnedChunk?.sentenceIdx === idx) {
                          setPinnedChunk(null)
                        }
                      }}
                      title={isEsShown ? 'Ocultar traducción' : 'Ver traducción de esta oración'}
                      className={`mt-0.5 inline-flex min-h-[28px] shrink-0 items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-medium transition-colors ${
                        isEsShown
                          ? 'border-warning/45 bg-warning/15 text-warning'
                          : 'border-line bg-surface text-muted hover:border-line-strong hover:text-ink'
                      }`}
                    >
                      <Languages strokeWidth={1.75} className="h-3.5 w-3.5" />
                      <span>ES</span>
                    </button>
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Interactive Glossary Sidebar */}
        <aside className="space-y-3 rounded-2xl border border-line bg-surface p-5">
          <div className="flex items-center justify-between border-b border-line pb-3">
            <h4 className="font-brand text-xs font-bold uppercase tracking-wider text-ink">
              Glosario Interactivo
            </h4>
            <span className="font-mono text-xs tabular-nums text-muted">
              {lesson.reading.glossary.length} términos
            </span>
          </div>

          {activeWord ? (
            <div className="rounded-xl border border-primary/50 bg-selected p-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-sm font-bold text-selected-ink">{activeWord.term}</span>
                  <p className="font-mono text-xs text-muted">
                    {activeWord.pronunciation}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <SpeakButton
                    text={activeWord.term}
                    tts={tts}
                    ttsId={`gloss-${activeWord.term}`}
                    title="Escuchar pronunciación del término"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedWord(null)
                      setHoveredSidebarWord(null)
                    }}
                    aria-label="Cerrar detalle del término"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-md text-icon hover:bg-surface-hover hover:text-ink"
                  >
                    <X strokeWidth={1.75} className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <p className="mt-2 text-xs font-semibold text-ink">
                {activeWord.translation}
              </p>
              <div className="mt-1.5 flex items-start justify-between gap-2">
                {(() => {
                  const match = activeWord.usage.match(/^(.+?)\s*\(([^()]+)\)\s*$/)
                  if (match) {
                    return (
                      <div className="min-w-0 flex-1 space-y-1">
                        <AlignedBilingualPair
                          en={match[1].trim()}
                          es={match[2].trim()}
                          showEs
                          surface="selected"
                          glossary={lesson.reading.glossary}
                          enClassName="text-xs leading-relaxed text-ink"
                          esClassName="border-l-2 border-line-strong pl-2 text-[11px] leading-relaxed text-muted"
                        />
                      </div>
                    )
                  }
                  return (
                    <p className="text-xs leading-relaxed text-muted">
                      {activeWord.usage}
                    </p>
                  )
                })()}
                <SpeakButton
                  text={activeWord.usage.split('(')[0]?.trim() || activeWord.usage}
                  tts={tts}
                  ttsId={`gloss-usage-${activeWord.term}`}
                  title="Escuchar ejemplo de uso"
                  compact
                />
              </div>
            </div>
          ) : (
            <p className="rounded-xl border border-dashed border-line-strong bg-raised p-3.5 text-xs leading-relaxed text-muted">
              Haz clic o pasa el cursor sobre cualquier palabra resaltada en la lectura (o de la
              lista abajo) para ver traducción, pronunciación y uso.
            </p>
          )}

          {!compactSurvival && (
            <div className="space-y-1.5">
              {lesson.reading.glossary.map((item) => {
                const active = activeWord?.term === item.term
                return (
                  <div
                    key={item.term}
                    onMouseEnter={() => setHoveredSidebarWord(item)}
                    onMouseLeave={() =>
                      setHoveredSidebarWord((curr) => (curr?.term === item.term ? null : curr))
                    }
                    className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 transition-colors ${
                      active
                        ? 'border-primary bg-selected'
                        : 'border-line bg-raised/50 hover:border-line-strong'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => setSelectedWord(item)}
                      className="flex min-w-0 flex-1 items-center justify-between gap-2 text-left"
                    >
                      <span
                        className={`truncate text-xs font-medium ${
                          active ? 'text-selected-ink' : 'text-ink'
                        }`}
                      >
                        {item.term}
                      </span>
                      <span className="truncate text-xs text-muted">
                        {item.translation}
                      </span>
                    </button>
                    <SpeakButton
                      text={item.term}
                      tts={tts}
                      ttsId={`gloss-row-${item.term}`}
                      compact
                    />
                  </div>
                )
              })}
            </div>
          )}
        </aside>
      </div>
    </div>
  )
}
