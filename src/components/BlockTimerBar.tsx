import { CheckCircle2, Pause, Play, RotateCcw, Timer } from 'lucide-react'
import { useBlockTimer } from '../hooks/useBlockTimer'

interface BlockTimerBarProps {
  title: string
  subtitle: string
  durationMinutes: number
  isCompleted: boolean
  onToggleComplete: () => void
  accent?: 'cobalt' | 'warning'
}

export function BlockTimerBar({
  title,
  subtitle,
  durationMinutes,
  isCompleted,
  onToggleComplete,
  accent = 'cobalt',
}: BlockTimerBarProps) {
  const timer = useBlockTimer(durationMinutes)

  const progressColor = accent === 'warning' ? 'bg-warning' : isCompleted ? 'bg-success' : 'bg-primary'

  return (
    <div className="timer rounded-2xl border border-line bg-surface p-4 sm:p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-brand text-base font-bold tracking-[-0.02em] text-ink">{title}</h2>
          <p className="mt-0.5 text-xs text-muted">{subtitle}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="flex h-10 items-center gap-1.5 rounded-lg border border-line bg-raised px-3">
            <Timer
              strokeWidth={1.75}
              className={`h-4 w-4 ${
                timer.isFinished ? 'text-success' : timer.isRunning ? 'text-accent' : 'text-muted'
              }`}
            />
            <span className="font-mono text-sm font-semibold tabular-nums text-ink">{timer.formatted}</span>
            <button
              type="button"
              onClick={timer.toggle}
              title={timer.isRunning ? 'Pausar temporizador' : 'Iniciar temporizador'}
              aria-label={timer.isRunning ? 'Pausar temporizador' : 'Iniciar temporizador'}
              className="ml-1 inline-flex h-7 w-7 items-center justify-center rounded-md bg-surface text-ink transition-colors hover:bg-surface-hover"
            >
              {timer.isRunning ? (
                <Pause strokeWidth={1.75} className="h-3.5 w-3.5" />
              ) : (
                <Play strokeWidth={1.75} className="h-3.5 w-3.5" />
              )}
            </button>
            <button
              type="button"
              onClick={timer.reset}
              title="Reiniciar temporizador"
              aria-label="Reiniciar temporizador"
              className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-surface text-icon transition-colors hover:bg-surface-hover hover:text-ink"
            >
              <RotateCcw strokeWidth={1.75} className="h-3.5 w-3.5" />
            </button>
          </div>

          {isCompleted && (
            <button
              type="button"
              onClick={onToggleComplete}
              className="inline-flex h-10 items-center gap-2 rounded-lg border px-3.5 text-xs font-semibold transition-colors border-success/45 bg-success/15 text-success hover:bg-success/20"
            >
              <CheckCircle2 strokeWidth={1.75} className="h-4 w-4" />
              Desmarcar paso
            </button>
          )}
        </div>
      </div>

      <div className="mt-3.5 h-1.5 w-full overflow-hidden rounded-full bg-raised">
        <div
          className={`h-full transition-all duration-300 ${progressColor}`}
          style={{ width: `${isCompleted ? 100 : timer.progressPercent}%` }}
        />
      </div>
    </div>
  )
}
