import { useState } from 'react'
import { ModelCredit } from './ModelCredit'
import { once, reviewAudio } from '../services/reviews'
import { useLiveQuery } from 'dexie-react-hooks'
import { Link } from 'react-router-dom'
import { db, saveAudioRecording, saveFeedback, updateDayProgress } from '../db/database'
import { useAudioRecorder } from '../hooks/useAudioRecorder'
import { conversation, evaluateSpeakingMonologue, type AiRuntimeConfig } from '../services/aiService'
import type { AudioRecordingRecord, DayLesson } from '../types/curriculum'
import { LESSON_BY_ID } from '../data/curriculum'
import { AudioBlobPlayer } from './AudioBlobPlayer'

const checkpointSpeaking: DayLesson['speaking'] = {
  ...LESSON_BY_ID.get(1)!.speaking,
  title: 'My Goals and Progress (60s)',
  promptEn:
    'Speak for 60 seconds about how you feel, your English and coding or study goals, and what you have done to reach them.',
  promptEs:
    'Habla durante 60 segundos sobre cómo te sientes, tus metas de inglés y de programación o estudio, y qué has hecho para alcanzarlas.',
  durationSeconds: 60,
}

export function Milestone({
  lesson,
  recordings,
  aiConfig,
  openSettings,
}: {
  lesson: DayLesson
  recordings: AudioRecordingRecord[]
  aiConfig: AiRuntimeConfig
  openSettings: () => void
}) {
  const { dayId } = lesson
  const progress = useLiveQuery(() => db.dayProgress.get(dayId), [dayId])
  const turns = progress?.conversation ?? []
  const [answer, setAnswer] = useState('')
  const [message, setMessage] = useState('')
  const [busy, setBusy] = useState(false)
  const recorder = useAudioRecorder()
  const rec = recordings.find((r) => r.kind === 'checkpoint')
  const run = async (fn: () => Promise<void>) => {
    setMessage('')
    setBusy(true)
    try {
      await fn()
    } catch (e) {
      setMessage((e as Error).message)
    } finally {
      setBusy(false)
    }
  }
  if (dayId % 7 && dayId % 30) return null
  return (
    <section className="panel milestone space-y-4">
      {dayId % 30 === 0 && (
        <>
          <h2>Control de voz · Día {dayId}</h2>
          <p>
            {checkpointSpeaking.promptEs} En <Link to="/voice">Mi voz</Link>, compara la claridad y las
            pausas con tu grabación del Día 1.
          </p>
          <p lang="en">{checkpointSpeaking.promptEn}</p>
          <button
            className="action"
            onClick={() =>
              run(async () => {
                if (!recorder.isRecording) {
                  window.speechSynthesis?.cancel()
                  await recorder.startRecording()
                  return
                }
                const result = await recorder.stopRecording()
                if (result)
                  await saveAudioRecording({
                    ...result,
                    dayId,
                    kind: 'checkpoint',
                    phraseIndex: -1,
                     label: 'Mis metas y mi progreso',
                  })
              })
            }
            disabled={busy}
          >
            {recorder.isRecording
              ? `Guardar · ${recorder.elapsedSeconds} s`
              : rec
                ? 'Repetir control'
                : 'Grabar control'}
          </button>
          {recorder.error && <p>{recorder.error}</p>}
          {rec && (
            <>
              <AudioBlobPlayer blob={rec.blob} />
              <button
                className="quiet"
                disabled={busy || !!rec.feedback?.speech}
                onClick={() =>
                  run(() =>
                    reviewAudio(rec, async () => {
                      if (!aiConfig.voice) return openSettings()
                      const speech = await evaluateSpeakingMonologue({
                        aiConfig,
                        audioBlob: rec.blob,
                         lesson: { ...lesson, speaking: checkpointSpeaking },
                      })
                      await saveFeedback(rec, { speech, model: aiConfig.voice })
                    }),
                  )
                }
              >
                {rec.feedback?.speech ? 'Análisis guardado' : 'Analizar control con IA'}
              </button>
              {rec.feedback?.speech && (
                <p>
                  {rec.feedback.speech.pronunciationNotesEs} {rec.feedback.speech.nextTipEs}
                  <ModelCredit by={rec.feedback.speech.verifiedBy} legacy={rec.feedback.model} />
                </p>
              )}
            </>
          )}
        </>
      )}
      {dayId % 7 === 0 && (
        <>
          <h2>Conversación semanal</h2>
          <p>Responde en inglés sin preparar un guion. Recibirás una sugerencia y una nueva pregunta.</p>
          {turns.map((turn, i) => (
            <div key={i}>
              {turn.note && <p className="text-accent">{turn.note}</p>}
              <strong>{turn.question}</strong>
              <ModelCredit by={turn.verifiedBy} generated />
              {turn.answer && <p>{turn.answer}</p>}
            </div>
          ))}
          {!!turns.length && (
            <textarea
              aria-label="Tu respuesta en inglés"
              placeholder="Write your answer…"
              maxLength={800}
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
            />
          )}
          <button
            className="action"
            disabled={busy || (!!turns.length && !answer.trim())}
            onClick={() =>
              run(() =>
                once(`conversation:${dayId}`, async () => {
                  if (((await db.dayProgress.get(dayId))?.conversation?.length ?? 0) !== turns.length) return
                  if (!aiConfig.text) return openSettings()
                  const previous = turns.map((t, i) => (i === turns.length - 1 ? { ...t, answer } : t))
                  const next = await conversation(aiConfig, lesson, previous.slice(-5))
                  await updateDayProgress(dayId, (p) => ({
                    ...p,
                    conversation: [...previous, { ...next, answer: '' }],
                  }))
                  setAnswer('')
                }),
              )
            }
          >
            {turns.length ? 'Responder al tutor' : 'Iniciar conversación con IA'}
          </button>
        </>
      )}
      <p role="status">{busy ? 'Procesando…' : message}</p>
    </section>
  )
}
