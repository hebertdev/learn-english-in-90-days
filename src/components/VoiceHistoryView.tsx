import { lazy, Suspense, useState } from 'react'
import { useSpeechSynthesis, type SpeechSynthesisController } from '../hooks/useSpeechSynthesis'
import { ModelCredit } from './ModelCredit'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Mic, Sparkles, Trash2 } from 'lucide-react'
import { deleteAudioRecording } from '../db/database'
import type { AudioRecordingRecord, DayLesson, DayMode, MonthNumber, RecordingKind } from '../types/curriculum'
import { formatSpanishDate } from '../utils/calendar2027'
import { AudioBlobPlayer } from './AudioBlobPlayer'

const VoiceAnalysis = lazy(() =>
  import('./VoiceAnalysis').then(({ VoiceAnalysis }) => ({ default: VoiceAnalysis })),
)

function SavedAnalysis({
  recording,
  lesson,
  tts,
}: {
  recording: AudioRecordingRecord
  lesson?: DayLesson
  tts: SpeechSynthesisController
}) {
  const [expanded, setExpanded] = useState(false)
  const feedback = recording.feedback
  if (!feedback) return null
  const { speech, repeat, model } = feedback
  return (
    <details
      className="text-sm"
      onToggle={(event) => {
        const open = event.currentTarget.open
        setExpanded(open)
        if (!open && tts.activeId?.includes(recording.id)) tts.stop()
      }}
    >
      <summary className="cursor-pointer py-1 font-semibold text-accent">Ver análisis guardado</summary>
      {expanded && speech ? (
        <Suspense fallback={<p role="status">Abriendo análisis…</p>}>
          {tts.error && (
            <p className="my-2 text-muted" role="status">
              {tts.error}
            </p>
          )}
          <VoiceAnalysis
            speech={speech}
            model={model}
            recordingId={recording.id}
            glossary={lesson?.reading.glossary}
            tts={tts}
          />
        </Suspense>
      ) : (
        repeat && (
          <>
            <ModelCredit by={repeat.verifiedBy} legacy={model} />
            <p lang="en" className="my-2">
              {repeat.heardText}
            </p>
            <p>{repeat.strengthsEs}</p>
            <p className="text-accent">
              {repeat.pronunciationIssues.map((x) => `${x.word}: ${x.tipEs}`).join(' ')}
            </p>
          </>
        )
      )}
    </details>
  )
}

interface VoiceHistoryViewProps {
  recordings: AudioRecordingRecord[]
  lessonById: Map<number, DayLesson>
  firstDayMode?: DayMode
}

export function VoiceHistoryView({ recordings, lessonById, firstDayMode }: VoiceHistoryViewProps) {
  const tts = useSpeechSynthesis()
  const [kindFilter, setKindFilter] = useState<'all' | RecordingKind>('speaking')
  const [monthFilter, setMonthFilter] = useState<'all' | MonthNumber>('all')

  const baseline = recordings.find((r) => r.dayId === 1 && r.kind === 'speaking')

  const filtered = recordings
    .filter(
      (r) =>
        kindFilter === 'all' ||
        r.kind === kindFilter ||
        (kindFilter === 'speaking' && r.kind === 'checkpoint'),
    )
    .filter((r) => {
      if (monthFilter === 'all') return true
      const lesson = lessonById.get(r.dayId)
      return lesson ? lesson.month === monthFilter : false
    })
    .sort((a, b) => a.dayId - b.dayId || a.phraseIndex - b.phraseIndex)

  const handleDelete = async (id: string) => {
    if (confirm('¿Eliminar esta grabación y su análisis?')) await deleteAudioRecording(id)
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-brand text-2xl font-bold tracking-[-0.03em] text-ink">Historial de mi voz</h1>
          <p className="mt-1 text-sm text-muted">
            Escucha cómo cambia tu inglés comparando el monólogo del Día 1 con tus prácticas de voz posteriores.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex rounded-xl border border-line bg-surface p-1 text-xs">
            <button
              type="button"
              onClick={() => setKindFilter('speaking')}
              className={`h-8 rounded-lg px-3 font-medium transition-colors ${
                kindFilter === 'speaking'
                  ? 'bg-nav-active font-semibold text-nav-active-ink'
                  : 'text-muted hover:text-ink'
              }`}
            >
              Monólogos
            </button>
            <button
              type="button"
              onClick={() => setKindFilter('shadowing')}
              className={`h-8 rounded-lg px-3 font-medium transition-colors ${
                kindFilter === 'shadowing'
                  ? 'bg-nav-active font-semibold text-nav-active-ink'
                  : 'text-muted hover:text-ink'
              }`}
            >
              Shadowing
            </button>
            <button
              type="button"
              onClick={() => setKindFilter('all')}
              className={`h-8 rounded-lg px-3 font-medium transition-colors ${
                kindFilter === 'all'
                  ? 'bg-nav-active font-semibold text-nav-active-ink'
                  : 'text-muted hover:text-ink'
              }`}
            >
              Todos
            </button>
          </div>

          <select
            aria-label="Filtrar por mes"
            value={String(monthFilter)}
            onChange={(e) => {
              const v = e.target.value
              setMonthFilter(v === 'all' ? 'all' : (Number(v) as MonthNumber))
            }}
            className="h-10 rounded-xl border border-line bg-surface px-3 text-xs text-ink outline-none focus:border-focus"
          >
            <option value="all">Todos los meses</option>
            <option value="1">Mes 1 · Enero</option>
            <option value="2">Mes 2 · Febrero</option>
            <option value="3">Mes 3 · Marzo</option>
          </select>
        </div>
      </div>

      {/* Baseline Comparison Card */}
      <div className="rounded-2xl border border-line-strong bg-surface p-5 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-selected text-selected-ink">
              <Sparkles strokeWidth={1.75} className="h-5 w-5" />
            </div>
            <div>
              <h2 className="font-brand text-base font-bold tracking-[-0.02em] text-ink">
                Tu grabación inicial · Día 1
              </h2>
              <p className="mt-0.5 text-xs text-muted">
                Compárala con los días 30, 60 y 90. Escucha la claridad, las pausas y cómo conectas tus ideas.
              </p>
            </div>
          </div>

          <Link
            to={firstDayMode === 'survival' ? '/day/1/survival/speaking' : '/day/1/block/3'}
            className="inline-flex h-10 items-center gap-1.5 rounded-lg bg-primary px-4 text-xs font-semibold text-on-primary transition-colors hover:bg-primary-hover active:bg-primary-pressed"
          >
            {baseline ? 'Ver reto del Día 1' : 'Grabar en el Día 1'}
            <ArrowUpRight strokeWidth={1.75} className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-4">
          {baseline ? (
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <AudioBlobPlayer blob={baseline.blob} />
              <span className="font-mono text-xs tabular-nums text-muted">
                {baseline.durationSeconds}s · {new Date(baseline.createdAt).toLocaleDateString('es-ES')}
              </span>
            </div>
          ) : (
            <p className="rounded-xl border border-dashed border-line-strong bg-raised px-4 py-3 text-xs text-muted">
              Graba el monólogo de 45 segundos del Día 1 sobre cómo te sientes y qué metas tienes.
            </p>
          )}
        </div>
      </div>

      {/* Recordings Timeline */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-line-strong bg-surface px-6 py-14 text-center">
          <Mic strokeWidth={1.75} className="h-8 w-8 text-icon" />
          <p className="mt-3 text-sm font-semibold text-ink">No hay grabaciones para este filtro todavía</p>
          <p className="mt-1 max-w-md text-xs leading-relaxed text-muted">
            Cuando grabes tus frases en el Bloque 2 (Shadowing) o tu monólogo diario en el Bloque 3 (Reto
            Oral), aparecerán aquí automáticamente.
          </p>
        </div>
      ) : (
        <div className={`grid grid-cols-1 items-start gap-4 ${filtered.length > 1 ? 'md:grid-cols-2' : ''}`}>
          {filtered.map((rec) => {
            const lesson = lessonById.get(rec.dayId)
            return (
              <div
                key={rec.id}
                className="flex min-w-0 flex-col gap-3 rounded-2xl border border-line bg-surface p-4"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="rounded-md bg-raised px-2 py-0.5 font-mono text-[11px] font-semibold tabular-nums text-ink">
                        {lesson ? `Día ${rec.dayId}` : 'Grabación previa al reto'}
                      </span>
                      {lesson && (
                        <span className="rounded-md bg-selected px-2 py-0.5 font-mono text-[11px] font-semibold text-selected-ink">
                          {lesson.level}
                        </span>
                      )}
                      <span
                        className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${
                          rec.kind === 'speaking' ? 'bg-success/15 text-success' : 'bg-info/15 text-info'
                        }`}
                      >
                        {rec.kind === 'checkpoint'
                          ? 'Control de 60 s'
                          : rec.kind === 'speaking'
                            ? 'Monólogo'
                            : `Shadowing #${rec.phraseIndex + 1}`}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-medium text-ink">{rec.label}</p>
                    <p className="mt-0.5 font-mono text-xs tabular-nums text-muted">
                      {lesson && `${formatSpanishDate(lesson.date)} · `}
                      {rec.durationSeconds}s · grabado{' '}
                      {new Date(rec.createdAt).toLocaleDateString('es-ES')}
                    </p>
                  </div>

                  <div className="flex items-center gap-1">
                    {lesson && (
                      <Link
                        to={`/day/${rec.dayId}/block/${rec.kind === 'shadowing' ? 2 : 3}`}
                        title="Abrir sesión de este día"
                        aria-label={`Abrir Día ${rec.dayId}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-icon transition-colors hover:bg-surface-hover hover:text-ink"
                      >
                        <ArrowUpRight strokeWidth={1.75} className="h-4 w-4" />
                      </Link>
                    )}
                    <button
                      type="button"
                      onClick={() => handleDelete(rec.id)}
                      title="Eliminar grabación"
                      aria-label="Eliminar grabación"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-muted transition-colors hover:bg-danger/10 hover:text-danger"
                    >
                      <Trash2 strokeWidth={1.75} className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <AudioBlobPlayer blob={rec.blob} />
                <SavedAnalysis recording={rec} lesson={lesson} tts={tts} />
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}
