import { useCallback, useEffect, useRef, useState } from 'react'
import { db, updateDayProgress } from '../db/database'
import { corrections } from '../services/reviews'
import type { DayProgressRecord } from '../types/curriculum'

type AnswerField = 'comprehensionAnswers' | 'personalizationAnswers'
type Answers = Partial<Pick<DayProgressRecord, AnswerField>>

function recoverAnswers(key: string): Answers {
  try {
    return JSON.parse(sessionStorage.getItem(key) ?? '{}') as Answers
  } catch {
    return {}
  }
}

export function useWrittenAnswers(progress: DayProgressRecord) {
  const { dayId } = progress
  const recoveryKey = `devenglish.writtenDraft.${dayId}`
  // Keep edits local while typing. Only changed fields are merged into IndexedDB.
  const [edits, setEdits] = useState(() => recoverAnswers(recoveryKey))
  const [saveError, setSaveError] = useState(false)
  const pending = useRef(edits)
  const timer = useRef<number | undefined>(undefined)
  const saving = useRef<Promise<boolean> | null>(null)

  const flush = useCallback(async (): Promise<boolean> => {
    window.clearTimeout(timer.current)
    while (saving.current) {
      if (!(await saving.current)) return false
    }

    const batch = pending.current
    if (!Object.keys(batch).length) return true
    saving.current = updateDayProgress(dayId, (current) => ({
      ...current,
      written: undefined,
      feedback: corrections(current),
      reviewSummary: undefined,
      comprehensionAnswers: { ...current.comprehensionAnswers, ...batch.comprehensionAnswers },
      personalizationAnswers: { ...current.personalizationAnswers, ...batch.personalizationAnswers },
    }))
      .then(() => {
        const remaining: Answers = {}
        for (const field of ['comprehensionAnswers', 'personalizationAnswers'] as const) {
          for (const [id, value] of Object.entries(pending.current[field] ?? {})) {
            if (batch[field]?.[id] !== value) (remaining[field] ??= {})[id] = value
          }
        }
        pending.current = remaining
        if (!Object.keys(remaining).length) {
          try {
            sessionStorage.removeItem(recoveryKey)
          } catch {
            // IndexedDB already has the changes.
          }
        }
        setSaveError(false)
        return true
      })
      .catch(() => {
        setSaveError(true)
        return false
      })
      .finally(() => {
        saving.current = null
      })
    return saving.current
  }, [dayId, recoveryKey])

  useEffect(() => {
    // A browser reload can interrupt an IndexedDB transaction. Retain its draft in this tab.
    const preserveDraft = () => {
      if (!db.isOpen() || !Object.keys(pending.current).length) return
      try {
        sessionStorage.setItem(recoveryKey, JSON.stringify(pending.current))
      } catch {
        // Still attempt to finish the IndexedDB write.
      }
      void flush()
    }
    const onVisibilityChange = () => {
      if (document.visibilityState === 'hidden') preserveDraft()
    }
    window.addEventListener('pagehide', preserveDraft)
    document.addEventListener('visibilitychange', onVisibilityChange)
    void flush()
    return () => {
      window.removeEventListener('pagehide', preserveDraft)
      document.removeEventListener('visibilitychange', onVisibilityChange)
      preserveDraft()
    }
  }, [flush, recoveryKey])

  const changeAnswer = (field: AnswerField, id: string, value: string) => {
    pending.current = { ...pending.current, [field]: { ...pending.current[field], [id]: value } }
    setEdits((previous) => ({ ...previous, [field]: { ...previous[field], [id]: value } }))
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => void flush(), 300)
  }

  return {
    comprehensionAnswers: { ...progress.comprehensionAnswers, ...edits.comprehensionAnswers },
    personalizationAnswers: { ...progress.personalizationAnswers, ...edits.personalizationAnswers },
    changeAnswer,
    flush,
    saveError,
  }
}
