import { Sparkles } from 'lucide-react'
import type { SpeechSynthesisController } from '../hooks/useSpeechSynthesis'
import type { MonologueAiResult } from '../services/aiService'
import type { VocabularyItem } from '../types/curriculum'
import { EnglishLineWithControls, SpeakButton } from './AudioTranslateControls'
import { ModelCredit } from './ModelCredit'

interface VoiceAnalysisProps {
  speech: MonologueAiResult
  model?: string
  recordingId: string
  glossary?: VocabularyItem[]
  tts: SpeechSynthesisController
}

export function VoiceAnalysis({ speech, model, recordingId, glossary, tts }: VoiceAnalysisProps) {
  return (
    <div className="space-y-3 rounded-xl border border-ai-border bg-ai-surface p-3 text-[13px] sm:p-4 [overflow-wrap:anywhere]">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="inline-flex items-center gap-2 font-brand text-sm font-bold text-ai">
          <Sparkles strokeWidth={1.75} className="h-4 w-4" />
          Análisis de voz
        </span>
        <span
          className={`rounded-full px-3 py-0.5 font-mono text-xs font-bold tabular-nums ${
            speech.score >= 80
              ? 'bg-success/15 text-success'
              : speech.score >= 60
                ? 'bg-warning/15 text-warning'
                : 'bg-danger/15 text-danger'
          }`}
        >
          {speech.score}/100
        </span>
      </div>
      <ModelCredit by={speech.verifiedBy} legacy={model} />

      <div className="rounded-lg border border-line bg-surface p-3.5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
            Transcripción de tu audio
          </p>
          <SpeakButton
            text={speech.transcript}
            tts={tts}
            ttsId={`ai-transcript-${recordingId}`}
            title="Escuchar transcripción"
            compact
          />
        </div>
        <p lang="en" className="mt-1.5 italic leading-relaxed text-ink">
          &ldquo;{speech.transcript}&rdquo;
        </p>
      </div>

      <div>
        <p className="font-semibold text-ai">Pronunciación y fluidez:</p>
        <p className="mt-1 leading-relaxed text-ink">{speech.pronunciationNotesEs}</p>
      </div>

      {speech.grammarCorrections?.length > 0 && (
        <div className="space-y-2">
          <p className="font-semibold text-warning">Correcciones clave:</p>
          {speech.grammarCorrections.map((c, i) => (
            <div
              key={i}
              className="flex items-start justify-between gap-2 rounded-lg border border-line bg-surface px-3.5 py-2.5"
            >
              <div>
                <p lang="en" className="text-danger line-through">
                  {c.original}
                </p>
                <p lang="en" className="font-semibold text-success">
                  → {c.corrected}
                </p>
                <p className="mt-0.5 text-xs text-muted">{c.reasonEs}</p>
              </div>
              <SpeakButton
                text={c.corrected}
                tts={tts}
                ttsId={`ai-corr-${recordingId}-${i}`}
                title="Escuchar frase corregida"
                compact
              />
            </div>
          ))}
        </div>
      )}

      {speech.naturalUpgrade?.trim() && (
        <div className="rounded-lg border border-success/40 bg-success/10 p-3">
          <p className="mb-2 font-semibold text-success">Versión más natural · Sugerencia de la IA</p>
          <EnglishLineWithControls
            en={speech.naturalUpgrade}
            speechTitle="Escuchar versión natural"
            es={speech.naturalUpgradeEs ?? ''}
            alignment={speech.naturalUpgradePairs}
            glossary={glossary}
            tts={tts}
            ttsId={`ai-upgrade-${recordingId}`}
            textClassName="text-[13px] leading-relaxed text-ink"
            compact
          />
        </div>
      )}

      <p className="text-xs text-muted">
        <strong className="font-semibold text-ink">Meta para mañana:</strong> {speech.nextTipEs}
      </p>
    </div>
  )
}
