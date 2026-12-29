import { useCallback, useEffect, useRef, useState } from 'react'

interface RecordingResult {
  blob: Blob
  mimeType: string
  durationSeconds: number
}

interface RecordingSession {
  stream?: MediaStream
  recorder?: MediaRecorder
  timer?: number
  resolveStop?: (result: RecordingResult | null) => void
}

export interface AudioRecorderState {
  isSupported: boolean
  isRecording: boolean
  elapsedSeconds: number
  error: string | null
  startRecording: () => Promise<boolean>
  stopRecording: () => Promise<RecordingResult | null>
}

function getPreferredMimeType(): string {
  if (typeof MediaRecorder === 'undefined') return ''
  const candidates = ['audio/webm;codecs=opus', 'audio/webm', 'audio/ogg;codecs=opus', 'audio/mp4']
  for (const type of candidates) {
    if (MediaRecorder.isTypeSupported(type)) return type
  }
  return ''
}

export function useAudioRecorder(): AudioRecorderState {
  const isSupported =
    typeof window !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    Boolean(navigator.mediaDevices?.getUserMedia) &&
    typeof MediaRecorder !== 'undefined'

  const [isRecording, setIsRecording] = useState(false)
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [error, setError] = useState<string | null>(null)
  const active = useRef<RecordingSession | null>(null)

  const release = useCallback((session: RecordingSession, result: RecordingResult | null = null) => {
    if (active.current !== session) return
    active.current = null
    window.clearInterval(session.timer)
    if (session.recorder) {
      session.recorder.ondataavailable = null
      session.recorder.onstop = null
      session.recorder.onerror = null
    }
    session.stream?.getTracks().forEach((track) => track.stop())
    session.resolveStop?.(result)
  }, [])

  useEffect(() => {
    return () => {
      const session = active.current
      // If the user already chose Save, let onstop deliver the final audio across navigation.
      if (session && !session.resolveStop) release(session)
    }
  }, [release])

  const startRecording = useCallback(async () => {
    if (!isSupported) {
      setError('Tu navegador no soporta grabación de audio (MediaRecorder API).')
      return false
    }
    if (active.current) return false
    const session: RecordingSession = {}
    active.current = session
    setError(null)
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
      if (active.current !== session) {
        stream.getTracks().forEach((track) => track.stop())
        return false
      }
      session.stream = stream
      const mimeType = getPreferredMimeType()
      const recorder = mimeType
        ? new MediaRecorder(stream, { mimeType, audioBitsPerSecond: 64000 })
        : new MediaRecorder(stream)
      session.recorder = recorder
      const chunks: Blob[] = []
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) chunks.push(event.data)
      }

      const startedAt = performance.now()
      const fail = (message: string) => {
        release(session)
        setIsRecording(false)
        setError(message)
      }
      recorder.onerror = () => fail('Se interrumpió la grabación. Inténtalo de nuevo.')
      recorder.onstop = () => {
        if (chunks.length === 0) {
          fail('No se capturó audio. Comprueba el micrófono y vuelve a grabar.')
          return
        }
        if (!session.resolveStop) {
          fail('El micrófono dejó de grabar. Comprueba la conexión e inténtalo de nuevo.')
          return
        }
        const durationSeconds = Math.max(1, Math.round((performance.now() - startedAt) / 1000))
        const finalMime = chunks[0].type || recorder.mimeType || mimeType
        release(session, {
          blob: new Blob(chunks, { type: finalMime }),
          mimeType: finalMime,
          durationSeconds,
        })
        setIsRecording(false)
      }

      // A single finalized recording lets Chromium include the WebM duration.
      recorder.start()
      setElapsedSeconds(0)
      setIsRecording(true)

      session.timer = window.setInterval(() => {
        setElapsedSeconds(Math.floor((performance.now() - startedAt) / 1000))
      }, 1000)
      return true
    } catch (err) {
      if (active.current !== session) return false
      release(session)
      const msg =
        err instanceof Error && err.name === 'NotAllowedError'
          ? 'Permiso de micrófono denegado. Actívalo en tu navegador para grabar.'
          : 'No se pudo acceder al micrófono. Verifica que esté conectado.'
      setError(msg)
      return false
    }
  }, [isSupported, release])

  const stopRecording = useCallback(() => {
    return new Promise<RecordingResult | null>((resolve) => {
      const session = active.current
      const recorder = session?.recorder
      if (!session || !recorder || recorder.state === 'inactive') {
        resolve(null)
        return
      }
      session.resolveStop = resolve
      try {
        recorder.stop()
      } catch {
        release(session)
        setIsRecording(false)
        setError('No se pudo finalizar la grabación. Inténtalo de nuevo.')
      }
    })
  }, [release])

  return {
    isSupported,
    isRecording,
    elapsedSeconds,
    error,
    startRecording,
    stopRecording,
  }
}
