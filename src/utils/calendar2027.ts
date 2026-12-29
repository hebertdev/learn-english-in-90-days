import type { DayProgressRecord, MonthNumber } from '../types/curriculum'
import { isDayCompleted } from '../db/database'

export const DEFAULT_START = '2027-01-01'

export function getTodayLocalIso(now = new Date()): string {
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function isoToLocalMidnight(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, (m ?? 1) - 1, d ?? 1, 0, 0, 0, 0)
}

export function getDayIdForDateIso(iso: string, startIso = DEFAULT_START): number | null {
  const start = isoToLocalMidnight(startIso).getTime()
  const target = isoToLocalMidnight(iso).getTime()
  const diffDays = Math.round((target - start) / 86_400_000)
  const dayId = diffDays + 1
  return dayId >= 1 && dayId <= 90 ? dayId : null
}

export function getDateIsoForDayId(dayId: number, startIso = DEFAULT_START): string {
  const start = isoToLocalMidnight(startIso)
  start.setDate(start.getDate() + (dayId - 1))
  return getTodayLocalIso(start)
}

export function formatSpanishDate(iso: string): string {
  const d = isoToLocalMidnight(iso)
  return new Intl.DateTimeFormat('es-ES', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(d)
}

export interface ChallengeMetrics {
  completedDaysCount: number
  normalCompletedCount: number
  survivalCompletedCount: number
  totalMinutes: number
  totalHours: number
  hoursProgressPercent: number
  currentStreak: number
  maxStreak: number
  monthCompleted: Record<1 | 2 | 3, number>
}

const NORMAL_BLOCK_MINUTES = {
  block1: 30,
  block2: 30,
  block3: 35,
  block4: 25,
} as const

const SURVIVAL_BLOCK_MINUTES = {
  reading: 10,
  flashcards: 10,
  speaking: 5,
} as const

export function computeChallengeMetrics(
  progressMap: Map<number, DayProgressRecord>,
  todayIso: string,
  startIso = DEFAULT_START,
): ChallengeMetrics {
  let completedDaysCount = 0
  let normalCompletedCount = 0
  let survivalCompletedCount = 0
  let totalMinutes = 0
  const monthCompleted: Record<1 | 2 | 3, number> = { 1: 0, 2: 0, 3: 0 }

  const completedFlags: boolean[] = Array(91).fill(false)

  for (let dayId = 1; dayId <= 90; dayId++) {
    const rec = progressMap.get(dayId)
    if (!rec) continue

    const done = isDayCompleted(rec)
    if (done) {
      completedFlags[dayId] = true
      completedDaysCount += 1
      if (rec.mode === 'survival') {
        survivalCompletedCount += 1
      } else {
        normalCompletedCount += 1
      }
      const m: MonthNumber = dayId <= 31 ? 1 : dayId <= 59 ? 2 : 3
      monthCompleted[m] += 1
    }

    if (rec.mode === 'survival') {
      if (rec.survivalBlocksCompleted.reading) totalMinutes += SURVIVAL_BLOCK_MINUTES.reading
      if (rec.survivalBlocksCompleted.flashcards) totalMinutes += SURVIVAL_BLOCK_MINUTES.flashcards
      if (rec.survivalBlocksCompleted.speaking) totalMinutes += SURVIVAL_BLOCK_MINUTES.speaking
    } else {
      if (rec.blocksCompleted.block1) totalMinutes += NORMAL_BLOCK_MINUTES.block1
      if (rec.blocksCompleted.block2) totalMinutes += NORMAL_BLOCK_MINUTES.block2
      if (rec.blocksCompleted.block3) totalMinutes += NORMAL_BLOCK_MINUTES.block3
      if (rec.blocksCompleted.block4) totalMinutes += NORMAL_BLOCK_MINUTES.block4
    }
  }

  let maxStreak = 0
  let running = 0
  for (let dayId = 1; dayId <= 90; dayId++) {
    if (completedFlags[dayId]) {
      running += 1
      if (running > maxStreak) maxStreak = running
    } else {
      running = 0
    }
  }

  let currentStreak = 0
  const todayDayId = getDayIdForDateIso(todayIso, startIso)
  if (todayDayId !== null) {
    let cursor = completedFlags[todayDayId] ? todayDayId : todayDayId - 1
    while (cursor >= 1 && completedFlags[cursor]) {
      currentStreak += 1
      cursor -= 1
    }
  } else {
    // Pre-start or post-challenge: reflect consecutive run ending at latest completed official day
    let highest = 0
    for (let dayId = 90; dayId >= 1; dayId--) {
      if (completedFlags[dayId]) {
        highest = dayId
        break
      }
    }
    let cursor = highest
    while (cursor >= 1 && completedFlags[cursor]) {
      currentStreak += 1
      cursor -= 1
    }
  }

  const totalHours = Number((totalMinutes / 60).toFixed(1))
  const hoursProgressPercent = Math.min(100, Number(((totalMinutes / (180 * 60)) * 100).toFixed(1)))

  return {
    completedDaysCount,
    normalCompletedCount,
    survivalCompletedCount,
    totalMinutes,
    totalHours,
    hoursProgressPercent,
    currentStreak,
    maxStreak,
    monthCompleted,
  }
}
