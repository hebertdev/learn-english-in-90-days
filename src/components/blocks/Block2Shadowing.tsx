import { modelLabel } from '../../services/models'
import { ModelCredit } from '../ModelCredit'
import { reviewAudio } from '../../services/reviews'
import { useState } from 'react'
import {
  Eye,
  EyeOff,
  Languages,
  Loader2,
  Mic,
  RotateCcw,
  Sparkles,
  Square,
  Trash2,
  Volume2,
} from 'lucide-react'
import { saveFeedback, buildRecordingId, deleteAudioRecording, saveAudioRecording } from '../../db/database'
import { useAudioRecorder } from '../../hooks/useAudioRecorder'
import type { SpeechSynthesisController } from '../../hooks/useSpeechSynthesis'
import { evaluateShadowingAudio, type AiRuntimeConfig } from '../../services/aiService'
import type { AudioRecordingRecord, DayLesson } from '../../types/curriculum'
import { AlignedBilingualPair } from '../AlignedBilingualText'
import { AudioBlobPlayer } from '../AudioBlobPlayer'
import { SpeakButton } from '../AudioTranslateControls'

interface Block2ShadowingProps {
  lesson: DayLesson
  tts: SpeechSynthesisController
  recordings: AudioRecordingRecord[]
  aiConfig: AiRuntimeConfig
  onOpenAiSettings: () => void
}

export function Block2Shadowing({
  lesson,
  tts,
  recordings,
  aiConfig,
  onOpenAiSettings,
}: Block2ShadowingProps) {
  const providerLabel = modelLabel(aiConfig.voice)
  const recorder = useAudioRecorder()
  const [recordingPhraseIdx, setRecordingPhraseIdx] = useState<number | null>(null)
  const [showAllTranslations, setShowAllTranslations] = useState(false)
  const [phraseEsOverrides, setPhraseEsOverrides] = useState<Record<number, boolean>>({})
  const [analyzingIdx, setAnalyzingIdx] = useState<number | null>(null)
  const [aiErrorByIdx, setAiErrorByIdx] = useState<Record<number, string>>({})

  const recordingByIdx = new Map<number, AudioRecordingRecord>()
  for (const r of recordings) {
    if (r.kind === 'shadowing') {
      recordingByIdx.set(r.phraseIndex, r)
    }
  }

  const handleToggleRecord = async (phraseIdx: number, phraseText: string) => {
    if (recorder.isRecording && recordingPhraseIdx === phraseIdx) {
      const result = await recorder.stopRecording()
      setRecordingPhraseIdx(null)
      if (result) {
        await saveAudioRecording({
          dayId: lesson.dayId,
          kind: 'shadowing',
          phraseIndex: phraseIdx,
          blob: result.blob,
          mimeType: result.mimeType,
          durationSeconds: result.durationSeconds,
          label: phraseText,
        })
      }
      return
    }

    if (recorder.isRecording) {
      await recorder.stopRecording()
      setRecordingPhraseIdx(null)
    }

    tts.stop()
    setRecordingPhraseIdx(phraseIdx)
    await recorder.startRecording()
  }

  const handleDelete = async (phraseIdx: number) => {
    const id = buildRecordingId(lesson.dayId, 'shadowing', phraseIdx)
    await deleteAudioRecording(id)
  }
  const handleAnalyzeWithAi = async (
    phraseIdx: number,
    expectedPhrase: string,
    recording: AudioRecordingRecord,
  ) => {
    if (recording.feedback || analyzingIdx !== null) return
    if (!aiConfig.voice) return onOpenAiSettings()
    setAnalyzingIdx(phraseIdx)
    setAiErrorByIdx((prev) => ({ ...prev, [phraseIdx]: '' }))
    try {
      await reviewAudio(recording, async () => {
        const result = await evaluateShadowingAudio({
          aiConfig,
          audioBlob: recording.blob,
          expectedPhrase,
          level: lesson.level,
        })
        await saveFeedback(recording, { repeat: result, model: aiConfig.voice })
      })
    } catch (err) {
      setAiErrorByIdx((prev) => ({
        ...prev,
        [phraseIdx]: err instanceof Error ? err.message : 'No se pudo analizar el audio.',
      }))
    } finally {
      setAnalyzingIdx(null)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs leading-relaxed text-muted">
          <strong className="font-semibold text-ink">Técnica de Shadowing:</strong> Escucha cada frase, imita
          inmediatamente el ritmo y la entonación en voz alta, grábate y compara tu audio con la voz de
          referencia. Al activar <strong className="font-semibold text-ink">ES</strong>, pasa el cursor (o
          toca) cualquier palabra para iluminar su equivalente exacto. También puedes pedirle a{' '}
          <strong className="font-semibold text-ai">Tutor IA ({providerLabel})</strong> que escuche tu
          grabación.
        </p>

        <button
          type="button"
          onClick={() => {
            setShowAllTranslations((v) => !v)
            setPhraseEsOverrides({})
          }}
          className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-lg border px-3.5 text-xs font-medium transition-colors ${
            showAllTranslations
              ? 'border-warning/45 bg-warning/15 text-warning'
              : 'border-line bg-surface text-ink hover:border-line-strong hover:bg-surface-hover'
          }`}
        >
          {showAllTranslations ? (
            <>
              <EyeOff strokeWidth={1.75} className="h-4 w-4" />
              Ocultar traducciones
            </>
          ) : (
            <>
              <Eye strokeWidth={1.75} className="h-4 w-4 text-icon" />
              Mostrar traducciones
            </>
          )}
        </button>
      </div>

      {recorder.error && (
        <p className="rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-xs text-danger">
          {recorder.error}
        </p>
      )}

      <div className="space-y-3">
        {lesson.shadowing.map((phrase, idx) => {
          const saved = recordingByIdx.get(idx)
          const isRecordingThis = recorder.isRecording && recordingPhraseIdx === idx
          const isAnalyzingThis = analyzingIdx === idx
          const aiFeedback = saved?.feedback?.repeat
          const aiError = aiErrorByIdx[idx]
          const ttsId = `day-${lesson.dayId}-shadow-${idx}`
          const isSpeakingThis = tts.activeId === ttsId
          const isEsShown = phraseEsOverrides[idx] ?? showAllTranslations

          return (
            <div
              key={idx}
              className="rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-line-strong"
            >
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-raised px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-muted">
                      Frase {idx + 1} / {lesson.shadowing.length}
                    </span>
                    {saved && (
                      <span className="rounded-md bg-success/15 px-2 py-0.5 font-mono text-[11px] font-medium tabular-nums text-success">
                        Grabada ({saved.durationSeconds}s)
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => setPhraseEsOverrides((prev) => ({ ...prev, [idx]: !isEsShown }))}
                      className={`inline-flex min-h-[26px] items-center gap-1 rounded-md border px-2 py-0.5 text-[11px] font-medium transition-colors ${
                        isEsShown
                          ? 'border-warning/45 bg-warning/15 text-warning'
                          : 'border-line bg-raised text-muted hover:border-line-strong hover:text-ink'
                      }`}
                    >
                      <Languages strokeWidth={1.75} className="h-3.5 w-3.5" />
                      {isEsShown ? 'Ocultar ES' : 'Ver ES'}
                    </button>
                  </div>
                  <AlignedBilingualPair
                    en={phrase.en}
                    es={phrase.es}
                    showEs={isEsShown}
                    glossary={lesson.reading.glossary}
                    enClassName="text-base font-medium leading-relaxed text-ink"
                    esClassName="border-l-2 border-line-strong pl-2.5 text-xs leading-relaxed text-muted"
                  />
                  <p className="text-xs text-accent">Foco de pronunciación: {phrase.pronunciationTip}</p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => tts.speak(phrase.en, ttsId)}
                    className={`inline-flex h-10 items-center gap-2 rounded-lg border px-3.5 text-xs font-medium transition-colors ${
                      isSpeakingThis
                        ? 'border-primary bg-primary text-on-primary'
                        : 'border-line bg-raised text-ink hover:border-line-strong hover:bg-surface-hover'
                    }`}
                  >
                    <Volume2 strokeWidth={1.75} className="h-4 w-4" />
                    Escuchar
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleRecord(idx, phrase.en)}
                    disabled={!recorder.isSupported}
                    className={`inline-flex h-10 items-center gap-2 rounded-lg px-4 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:bg-raised disabled:text-disabled ${
                      isRecordingThis
                        ? 'animate-pulse border border-danger bg-danger text-on-primary'
                        : saved
                          ? 'border border-line bg-surface text-ink hover:border-line-strong hover:bg-surface-hover'
                          : 'bg-primary text-on-primary hover:bg-primary-hover active:bg-primary-pressed'
                    }`}
                  >
                    {isRecordingThis ? (
                      <>
                        <Square strokeWidth={1.75} className="h-3.5 w-3.5 fill-current" />
                        Detener ({recorder.elapsedSeconds}s)
                      </>
                    ) : saved ? (
                      <>
                        <RotateCcw strokeWidth={1.75} className="h-4 w-4 text-icon" />
                        Regrabar
                      </>
                    ) : (
                      <>
                        <Mic strokeWidth={1.75} className="h-4 w-4" />
                        Grabar voz
                      </>
                    )}
                  </button>
                </div>
              </div>

              {saved && (
                <div className="mt-4 space-y-3 rounded-xl border border-line bg-raised p-3.5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-1 items-center gap-3">
                      <span className="shrink-0 text-xs font-medium text-muted">Tu voz:</span>
                      <AudioBlobPlayer blob={saved.blob} />
                    </div>

                    <div className="flex flex-wrap items-center gap-2 self-end sm:self-center">
                      <button
                        type="button"
                        disabled={analyzingIdx !== null || !!aiFeedback}
                        onClick={() => handleAnalyzeWithAi(idx, phrase.en, saved)}
                        className="inline-flex h-10 items-center gap-2 rounded-lg border border-ai-border bg-ai-surface px-3.5 text-xs font-semibold text-ai transition-colors hover:border-ai/60 hover:bg-surface-hover disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {isAnalyzingThis ? (
                          <Loader2 strokeWidth={1.75} className="h-4 w-4 animate-spin" />
                        ) : (
                          <Sparkles strokeWidth={1.75} className="h-4 w-4" />
                        )}
                        {isAnalyzingThis
                          ? 'Escuchando...'
                          : aiFeedback
                            ? 'Análisis guardado'
                            : 'Analizar pronunciación (IA)'}
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(idx)}
                        title="Eliminar grabación"
                        aria-label="Eliminar grabación"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-muted transition-colors hover:bg-danger/10 hover:text-danger"
                      >
                        <Trash2 strokeWidth={1.75} className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  {aiError && (
                    <p className="rounded-lg border border-danger/40 bg-danger/10 px-3 py-2 text-xs text-danger">
                      {aiError}
                    </p>
                  )}

                  {/* AI Feedback Panel (Strictly Glacier AI tokens: --ai-surface / --ai-border / --ai) */}
                  {aiFeedback && (
                    <div className="space-y-3 rounded-xl border border-ai-border bg-ai-surface p-4 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-ai">
                          <Sparkles strokeWidth={1.75} className="h-4 w-4" />
                          Pronunciación
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 font-mono text-xs font-bold tabular-nums ${
                            aiFeedback.score >= 80
                              ? 'bg-success/15 text-success'
                              : aiFeedback.score >= 60
                                ? 'bg-warning/15 text-warning'
                                : 'bg-danger/15 text-danger'
                          }`}
                        >
                          {aiFeedback.score}/100
                        </span>
                      </div>
                      <ModelCredit by={aiFeedback.verifiedBy} legacy={saved.feedback?.model} />

                      <p className="text-muted">
                        Lo que escuchó la IA:{' '}
                        <span className="italic text-ink">&ldquo;{aiFeedback.heardText}&rdquo;</span>
                      </p>

                      <p className="text-success">
                        <strong className="font-semibold">Bien logrado:</strong> {aiFeedback.strengthsEs}
                      </p>

                      {aiFeedback.pronunciationIssues.length > 0 && (
                        <div className="space-y-2">
                          <p className="font-semibold text-warning">Puntos a pulir:</p>
                          {aiFeedback.pronunciationIssues.map((item, i) => (
                            <div
                              key={i}
                              className="flex items-start justify-between gap-2 rounded-lg border border-line bg-surface px-3 py-2.5"
                            >
                              <div>
                                <span className="font-mono font-semibold text-accent">{item.word}</span>
                                <span className="text-muted"> — {item.issueEs}</span>
                                <p className="mt-0.5 text-xs text-ink">Tip: {item.tipEs}</p>
                              </div>
                              <SpeakButton
                                text={item.word}
                                tts={tts}
                                ttsId={`shadow-issue-${idx}-${i}`}
                                title="Escuchar palabra correcta"
                                compact
                              />
                            </div>
                          ))}
                        </div>
                      )}

                      <p className="text-xs text-muted">{aiFeedback.encouragementEs}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
