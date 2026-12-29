import { Link } from 'react-router-dom'
import { ArrowLeft, Compass, Navigation } from 'lucide-react'

interface NotFoundViewProps {
  title?: string
  description?: string
  currentDayId: number
}

export function NotFoundView({
  title = 'Ruta no encontrada',
  description = 'La dirección que abriste no corresponde a ninguna vista o día del reto (los días válidos van del 0 al 90).',
  currentDayId,
}: NotFoundViewProps) {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center justify-center rounded-2xl border border-line bg-surface px-6 py-14 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-selected text-selected-ink">
        <Compass strokeWidth={1.75} className="h-6 w-6" />
      </div>
      <span className="mt-4 rounded-md border border-line bg-raised px-2.5 py-1 font-mono text-xs tabular-nums text-muted">
        404 · DevEnglish 90
      </span>
      <h1 className="font-brand mt-3 text-xl font-bold tracking-[-0.03em] text-ink">{title}</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex h-10 items-center gap-2 rounded-lg border border-line bg-surface px-4 text-xs font-medium text-ink transition-colors hover:border-line-strong hover:bg-surface-hover"
        >
          <ArrowLeft strokeWidth={1.75} className="h-4 w-4 text-icon" />
          Volver al calendario
        </Link>
        <Link
          to={`/day/${currentDayId}`}
          className="inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-xs font-semibold text-on-primary transition-colors hover:bg-primary-hover active:bg-primary-pressed"
        >
          <Navigation strokeWidth={1.75} className="h-4 w-4" />
          Ir al Día {currentDayId}
        </Link>
      </div>
    </div>
  )
}
