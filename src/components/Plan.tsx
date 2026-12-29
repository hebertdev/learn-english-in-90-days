import { useState } from 'react'
import { frequentErrors } from '../services/rubric'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  AudioLines,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock3,
  Flame,
  Lock,
  Play,
  Target,
  Timer,
} from 'lucide-react'
import { getMaxUnlockedDay, hasAnyDayActivity, isDayCompleted, setDayMode } from '../db/database'
import {
  computeChallengeMetrics,
  formatSpanishDate,
  getDayIdForDateIso,
  getTodayLocalIso,
  isoToLocalMidnight,
} from '../utils/calendar2027'
import type { AudioRecordingRecord, DayLesson, DayProgressRecord } from '../types/curriculum'

const practiceTips: Record<string, string> = {
  Mayúsculas: 'Escribe el pronombre I siempre en mayúscula: I work from home.',
  Puntuación: 'Cierra una pregunta directa con un signo de interrogación: Are you ready?',
  Ortografía: 'Escribe una palabra difícil de memoria, compárala con el original y repítela en una frase.',
  Artículos: 'Introduce algo con a o an y usa the al volver a mencionarlo: I found a bug. The bug is fixed.',
  Concordancia: 'Cambia el sujeto en presente: I work here → She works here.',
  'Tiempos verbales': 'Cambia la referencia de tiempo: I test the app every day → I tested it yesterday.',
  Preposiciones: 'Prueba at para una hora y on para un día: at nine on Monday.',
  'Orden de palabras': 'Compara afirmación y pregunta: You are ready → Are you ready?',
  Negación: 'Usa el auxiliar y el verbo base: She works here → She doesn’t work here.',
  Vocabulario: 'Elige un término del glosario y úsalo en una frase sobre tu trabajo.',
  Naturalidad: 'Repite una expresión completa y cambia un detalle: take a break → take a short break.',
  Comprensión: 'Localiza en la lectura quién hizo qué y cuándo. Responde con tus propias palabras.',
  Otros: 'Revisa la explicación del tutor y reescribe tu respuesta sin mirar el modelo.',
}

export function Plan({
  lessons,
  start,
  progress,
  recordings,
  openSettings,
  onOpen,
}: {
  lessons: Map<number, DayLesson>
  start: string
  progress: Map<number, DayProgressRecord>
  recordings: AudioRecordingRecord[]
  openSettings: () => void
  onOpen: (id: number) => void
}) {
  const today = getTodayLocalIso()
  const mistakes = frequentErrors(progress.values())
  const current = getDayIdForDateIso(today, start)
  const metrics = computeChallengeMetrics(progress, today, start)
  const course = Array.from(lessons.values()).slice(1)
  const maxUnlockedDay = getMaxUnlockedDay(progress)
  const ongoing = Array.from(progress.values())
    .filter(
      (p) =>
        p.dayId <= maxUnlockedDay && !isDayCompleted(p) && (p.mode === 'survival' || hasAnyDayActivity(p)),
    )
    .map((d) => ({ dayId: d.dayId, updatedAt: d.updatedAt }))
    .concat(
      recordings
        .filter((r) => r.dayId <= maxUnlockedDay && !isDayCompleted(progress.get(r.dayId)))
        .map((r) => ({ dayId: r.dayId, updatedAt: r.createdAt })),
    )
    .sort((a, b) => b.updatedAt - a.updatedAt)[0]
  const first = course.find((d) => !isDayCompleted(progress.get(d.dayId)))
  const fresh =
    !metrics.completedDaysCount && !isDayCompleted(progress.get(0)) && !recordings.some((r) => r.dayId > 0)
  const id = !first ? 90 : (ongoing?.dayId ?? (fresh ? 0 : first.dayId))
  const state = progress.get(id)
  const lesson = lessons.get(id)!
  const short = state?.mode === 'survival'
  const steps = short
    ? ['Lee y escucha', 'Repasa', 'Habla']
    : ['Lee y escucha', 'Escucha y repite', 'Escribe y habla', 'Repasa']
  const flags = Object.values((short ? state?.survivalBlocksCompleted : state?.blocksCompleted) ?? {})
  const step = Math.max(
    0,
    flags.findIndex((v) => !v),
  )
  const [week, setWeek] = useState(Math.floor((Math.max(1, id) - 1) / 7))
  const [period, setPeriod] = useState(id <= 31 ? 1 : id <= 59 ? 2 : 3)
  const span = course.filter((d) => d.month === period)
  const offset = (isoToLocalMidnight(span[0].date).getDay() + 6) % 7
  const complete = !first
  const activities = (day: number) =>
    hasAnyDayActivity(progress.get(day), recordings.some((r) => r.dayId === day) ? 1 : 0)
  const status = (i: number) =>
    isDayCompleted(progress.get(i)) ? 'finished' : i === id ? 'next' : activities(i) ? 'started' : ''
  const label = complete
    ? 'Repasar última lección'
    : activities(id)
      ? 'Continuar práctica'
      : id === 0
        ? 'Empezar diagnóstico'
        : 'Empezar práctica'
  return (
    <div className="plan">
      <section className="feature">
        <div className="hero">
          <div className="eyebrow">
            <AudioLines size={17} />{' '}
            {complete ? 'Reto completado' : id === 0 ? 'Día 0 · Diagnóstico' : `Día ${id} de 90`} <i />{' '}
            {lesson.level}
          </div>
          <h1>{id === 0 ? 'Tu primera práctica' : lesson.title}</h1>
          <p>
            {id === 0
              ? 'Escucha, repite y graba una presentación de 60 segundos para comparar tu progreso.'
              : lesson.topicEs}
          </p>
          <div className="track-label">
            {complete ? '90 días completados' : `Paso ${step + 1} de ${steps.length} · ${steps[step]}`}
          </div>
          <div className="tracks">
            {steps.map((s, i) => (
              <span key={s} className={flags[i] ? 'done' : i === step ? 'here' : ''} />
            ))}
          </div>
          <div className="hero-actions">
            <button onClick={() => onOpen(id)}>
              <Play size={16} fill="currentColor" />
              {label}
            </button>
            {!complete && (
              <button
                onClick={async () => {
                  await setDayMode(id, short ? 'normal' : 'survival')
                  onOpen(id)
                }}
              >
                <Timer size={17} />
                {short ? 'Tengo 2 horas' : 'Tengo 25 min'}
              </button>
            )}
          </div>
        </div>
        <aside className="panel totals">
          <div
            className="ring"
            style={{
              background: `conic-gradient(var(--primary) ${metrics.completedDaysCount * 4}deg, var(--raised) 0)`,
            }}
          >
            <div>
              <strong>
                {metrics.completedDaysCount}
                <em>/90</em>
              </strong>
              <small>días</small>
            </div>
          </div>
          <div className="stats">
            <span title={`Mejor racha: ${metrics.maxStreak} días`}>
              <Flame />
              <b>{metrics.currentStreak} d</b>Racha
            </span>
            <span>
              <Clock3 />
              <b>{metrics.totalHours} h</b>Estimadas
            </span>
            <span>
              <Target />
              <b>{recordings.length}</b>Audios
            </span>
          </div>
          <Link to="/voice">
            Escuchar mi progreso <ArrowRight size={16} />
          </Link>
        </aside>
      </section>
      <details className="panel study-guide mt-5 p-5">
        <summary>Cómo estudiar · Del diagnóstico al día 90</summary>
        <p>
          El diagnóstico es opcional. Si prefieres empezar ya, abre el <Link to="/day/1">día 1</Link>.
          Completa todos los pasos de una modalidad para desbloquear el día siguiente. Puedes volver a
          cualquier día abierto.
        </p>
        <ol>
          <li>
            <strong>Fundamentos · días 1–31.</strong> Escucha una frase sin traducir, identifica la idea
            principal y compruébala en español.
          </li>
          <li>
            <strong>Conversación · días 32–59.</strong> Repite al mismo ritmo que la voz de ejemplo. Grábate y
            compara las pausas en «Mi voz».
          </li>
          <li>
            <strong>Inglés profesional · días 60–90.</strong> Adapta lo aprendido a tu trabajo:{' '}
            <span lang="en">I fixed a bug today.</span> (Hoy corregí un error). ¿Qué hiciste tú?
          </li>
        </ol>
        <p>
          ¿Tienes poco tiempo? La sesión de 25 minutos combina lectura, tarjetas y voz. Los pasos marcados se
          guardan por separado en cada modalidad.
        </p>
      </details>
      {mistakes.length > 0 && (
        <details className="panel mt-5 p-5">
          <summary className="font-semibold">
            Errores frecuentes · {mistakes[0][0]} ({mistakes[0][1]})
          </summary>
          <p className="muted mt-2">
            Veces que la IA detectó cada dificultad en tus respuestas escritas. La próxima práctica extra del
            paso 4 reforzará las dos más frecuentes.
          </p>
          <p className="mt-2">
            Para repasar, elige una corrección del paso 3, tapa la solución y escribe otra frase con la misma
            regla.{' '}
            <Link className="underline" to={`/day/${maxUnlockedDay}`}>
              Abrir mi lección
            </Link>
          </p>
          <ul className="mt-3 space-y-2">
            {mistakes.map(([name, count]) => (
              <li key={name} className="rounded-xl bg-raised p-3">
                <strong className="row">
                  <span>{name}</span>
                  <span>{count}</span>
                </strong>
                <p className="text-sm mt-1">{practiceTips[name]}</p>
              </li>
            ))}
          </ul>
        </details>
      )}
      <div className="plan-head row">
        <h2>Mi plan de estudio</h2>
        <button className="quiet" onClick={openSettings}>
          <CalendarDays size={16} />
          Inicio: {formatSpanishDate(start)}
        </button>
      </div>
      <div className="row plan-links">
        <Link to="/day/0">
          <AudioLines size={17} /> Día 0 · Diagnóstico{' '}
          {isDayCompleted(progress.get(0)) && <Check size={15} />}
        </Link>
        {current && current <= maxUnlockedDay && (
          <Link to={`/day/${current}`}>
            Hoy · Día {current} <ArrowRight size={16} />
          </Link>
        )}
      </div>
      <section className="panel mobile-week">
        <div className="row">
          <button aria-label="Semana anterior" disabled={!week} onClick={() => setWeek(week - 1)}>
            <ChevronLeft />
          </button>
          <strong>Semana {week + 1} de 13</strong>
          <button aria-label="Semana siguiente" disabled={week === 12} onClick={() => setWeek(week + 1)}>
            <ChevronRight />
          </button>
        </div>
        {course.slice(week * 7, week * 7 + 7).map((d) => {
          const locked = d.dayId > maxUnlockedDay
          if (locked)
            return (
              <div
                key={d.dayId}
                className="day-locked"
                aria-disabled="true"
                title={`Completa el Día ${d.dayId - 1} para desbloquear`}
              >
                <b>
                  <Lock size={14} />
                </b>
                <span>
                  {d.title}
                  <small>
                    Completa el Día {d.dayId - 1} para desbloquear · {d.level}
                  </small>
                </span>
                <Lock size={15} />
              </div>
            )
          return (
            <Link key={d.dayId} to={`/day/${d.dayId}`} className={status(d.dayId)}>
              <b>{status(d.dayId) === 'finished' ? <Check /> : d.dayId}</b>
              <span>
                {d.title}
                <small>
                  {formatSpanishDate(d.date)} · {d.level}
                </small>
              </span>
              <ChevronRight size={17} />
            </Link>
          )
        })}
      </section>
      <section className="panel desktop-calendar">
        <div className="row">
          <div className="periods">
            {['Fundamentos', 'Conversación', 'Inglés profesional'].map((title, i) => (
              <button key={title} aria-pressed={period === i + 1} onClick={() => setPeriod(i + 1)}>
                {i + 1}. {title}
              </button>
            ))}
          </div>
          <span className="muted">
            {span.filter((d) => isDayCompleted(progress.get(d.dayId))).length} / {span.length} días
          </span>
        </div>
        <div className="week-grid">
          {['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map((d) => (
            <small key={d}>{d}</small>
          ))}
          {span.map((d, i) => {
            const locked = d.dayId > maxUnlockedDay
            if (locked)
              return (
                <div
                  key={d.dayId}
                  style={i === 0 ? { gridColumnStart: offset + 1 } : undefined}
                  className="day-locked"
                  aria-disabled="true"
                  title={`Completa el Día ${d.dayId - 1} para desbloquear`}
                >
                  <div className="row">
                    <strong>Día {d.dayId}</strong>
                    <Lock size={15} />
                  </div>
                  <p>{d.title}</p>
                  <small>Bloqueado</small>
                </div>
              )
            return (
              <Link
                key={d.dayId}
                to={`/day/${d.dayId}`}
                style={i === 0 ? { gridColumnStart: offset + 1 } : undefined}
                className={status(d.dayId)}
                aria-current={d.dayId === current ? 'date' : undefined}
              >
                <div className="row">
                  <strong>Día {d.dayId}</strong>
                  {status(d.dayId) === 'finished' ? <Check size={17} /> : <small>{d.level}</small>}
                </div>
                <p>{d.title}</p>
                <small>
                  {formatSpanishDate(d.date)
                    .split(',')
                    .pop()
                    ?.replace(/\s*\d{4}$/, '')}
                </small>
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}
