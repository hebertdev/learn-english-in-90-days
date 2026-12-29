import { useCallback, useEffect, useRef, useState } from 'react'
import { db, setAppSetting } from '../db/database'

export type SpeechRate = 0.7 | 0.85 | 1.0

export interface SpeechSynthesisController {
  isSupported: boolean
  voices: SpeechSynthesisVoice[]
  selectedVoiceURI: string
  setSelectedVoiceURI: (uri: string) => void
  rate: SpeechRate
  setRate: (rate: SpeechRate) => void
  error: string
  isSpeaking: boolean
  activeId: string | null
  speak: (text: string, id?: string) => void
  speakSequence: (items: { id: string; text: string }[]) => void
  stop: () => void
}

function rankEnglishVoice(voice: SpeechSynthesisVoice): number {
  const lang = voice.lang.toLowerCase()
  const name = voice.name.toLowerCase()
  let score = 0
  if (lang === 'en-us') score += 50
  else if (lang === 'en-gb') score += 45
  else if (lang.startsWith('en-')) score += 30
  else return -1

  if (
    name.includes('google') ||
    name.includes('natural') ||
    name.includes('samantha') ||
    name.includes('daniel')
  ) {
    score += 20
  }
  if (voice.localService) score += 5
  return score
}

export function useSpeechSynthesis(initialRate: SpeechRate = 0.85): SpeechSynthesisController {
  const isSupported = typeof window !== 'undefined' && 'speechSynthesis' in window
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([])
  const [selectedVoiceURI, setSelectedVoiceURI] = useState<string>('')
  const [rate, setRate] = useState<SpeechRate>(initialRate)
  const [error, setError] = useState('')
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [activeId, setActiveId] = useState<string | null>(null)
  const queueCancelledRef = useRef(false)

  useEffect(() => {
    void db.appSettings.bulkGet(['speechRate', 'speechVoice']).then(([speed, voice]) => {
      const r = Number(speed?.value)
      if (r === 0.7 || r === 0.85 || r === 1) setRate(r)
      if (voice?.value && window.speechSynthesis?.getVoices().some((v) => v.voiceURI === voice.value))
        setSelectedVoiceURI(voice.value)
    })
  }, [])

  useEffect(() => {
    if (!isSupported) return

    const loadVoices = () => {
      const all = window.speechSynthesis.getVoices()
      const englishVoices = all
        .filter((v) => v.lang.toLowerCase().startsWith('en'))
        .sort((a, b) => rankEnglishVoice(b) - rankEnglishVoice(a))

      setVoices(englishVoices)
      setSelectedVoiceURI((prev) => {
        if (prev && englishVoices.some((v) => v.voiceURI === prev)) return prev
        return englishVoices[0]?.voiceURI ?? ''
      })
    }

    loadVoices()
    window.speechSynthesis.addEventListener?.('voiceschanged', loadVoices)
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', loadVoices)
      window.speechSynthesis.cancel()
    }
  }, [isSupported])

  const stop = useCallback(() => {
    if (!isSupported) return
    queueCancelledRef.current = true
    window.speechSynthesis.cancel()
    setIsSpeaking(false)
    setActiveId(null)
  }, [isSupported])

  const getActiveVoice = useCallback((): SpeechSynthesisVoice | null => {
    if (!selectedVoiceURI) return voices[0] ?? null
    return voices.find((v) => v.voiceURI === selectedVoiceURI) ?? voices[0] ?? null
  }, [selectedVoiceURI, voices])

  const speak = useCallback(
    (text: string, id = 'single') => {
      if (!isSupported || !text.trim()) return
      setError('')
      queueCancelledRef.current = false
      window.speechSynthesis.cancel()

      const utterance = new SpeechSynthesisUtterance(text)
      const voice = getActiveVoice()
      if (voice) {
        utterance.voice = voice
        utterance.lang = voice.lang
      } else {
        utterance.lang = 'en-US'
      }
      utterance.rate = rate
      utterance.pitch = 1

      utterance.onstart = () => {
        setIsSpeaking(true)
        setActiveId(id)
      }
      utterance.onend = () => {
        setIsSpeaking(false)
        setActiveId(null)
      }
      utterance.onerror = (event) => {
        if (!['canceled', 'interrupted'].includes(event.error))
          setError(
            'No se pudo reproducir la voz. Comprueba que tengas una voz en inglés instalada y conexión si la requiere.',
          )
        setIsSpeaking(false)
        setActiveId(null)
      }

      window.speechSynthesis.speak(utterance)
    },
    [getActiveVoice, isSupported, rate],
  )

  const speakSequence = useCallback(
    (items: { id: string; text: string }[]) => {
      if (!isSupported || items.length === 0) return
      setError('')
      queueCancelledRef.current = false
      window.speechSynthesis.cancel()

      const voice = getActiveVoice()

      const playAt = (index: number) => {
        if (queueCancelledRef.current || index >= items.length) {
          setIsSpeaking(false)
          setActiveId(null)
          return
        }
        const item = items[index]
        const utterance = new SpeechSynthesisUtterance(item.text)
        if (voice) {
          utterance.voice = voice
          utterance.lang = voice.lang
        } else {
          utterance.lang = 'en-US'
        }
        utterance.rate = rate
        utterance.pitch = 1

        utterance.onstart = () => {
          setIsSpeaking(true)
          setActiveId(item.id)
        }
        utterance.onend = () => {
          if (!queueCancelledRef.current) {
            playAt(index + 1)
          }
        }
        utterance.onerror = (event) => {
          if (!['canceled', 'interrupted'].includes(event.error))
            setError(
              'No se pudo reproducir la voz. Comprueba que tengas una voz en inglés instalada y conexión si la requiere.',
            )
          setIsSpeaking(false)
          setActiveId(null)
        }

        window.speechSynthesis.speak(utterance)
      }

      playAt(0)
    },
    [getActiveVoice, isSupported, rate],
  )

  return {
    isSupported,
    error: isSupported
      ? error
      : 'Este navegador no ofrece lectura en voz alta. Puedes seguir con el texto y las traducciones.',
    voices,
    selectedVoiceURI,
    setSelectedVoiceURI: (uri) => {
      setSelectedVoiceURI(uri)
      void setAppSetting('speechVoice', uri)
    },
    rate,
    setRate: (r) => {
      setRate(r)
      void setAppSetting('speechRate', String(r))
    },
    isSpeaking,
    activeId,
    speak,
    speakSequence,
    stop,
  }
}
