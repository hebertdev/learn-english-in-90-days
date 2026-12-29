import { useCallback, useEffect, useState } from 'react'

export interface BlockTimerController {
  remainingSeconds: number
  isRunning: boolean
  isFinished: boolean
  progressPercent: number
  toggle: () => void
  pause: () => void
  reset: () => void
  formatted: string
}

export function formatTimerSeconds(totalSeconds: number): string {
  const clamped = Math.max(0, totalSeconds)
  const mins = Math.floor(clamped / 60)
  const secs = clamped % 60
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
}

export function useBlockTimer(initialMinutes: number): BlockTimerController {
  const totalSeconds = Math.max(1, Math.round(initialMinutes * 60))
  const [remainingSeconds, setRemainingSeconds] = useState(totalSeconds)
  const [isRunning, setIsRunning] = useState(false)

  useEffect(() => {
    if (!isRunning) return
    const id = window.setInterval(() => {
      setRemainingSeconds((prev) => {
        if (prev <= 1) {
          setIsRunning(false)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(id)
  }, [isRunning])

  const toggle = useCallback(() => {
    setIsRunning((prev) => {
      if (!prev && remainingSeconds === 0) {
        setRemainingSeconds(totalSeconds)
        return true
      }
      return !prev
    })
  }, [remainingSeconds, totalSeconds])

  const pause = useCallback(() => setIsRunning(false), [])

  const reset = useCallback(() => {
    setIsRunning(false)
    setRemainingSeconds(totalSeconds)
  }, [totalSeconds])

  const elapsed = totalSeconds - remainingSeconds
  const progressPercent = Math.min(100, Math.round((elapsed / totalSeconds) * 100))

  return {
    remainingSeconds,
    isRunning,
    isFinished: remainingSeconds === 0,
    progressPercent,
    toggle,
    pause,
    reset,
    formatted: formatTimerSeconds(remainingSeconds),
  }
}
