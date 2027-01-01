import type { DayLesson } from '../types/curriculum'

export interface SrsFlashcard {
  id: string
  sourceDayId: number
  sourceLabel: string
  intervalTag: 'Hoy (N)' | 'Ayer (N-1)' | 'Hace 3 días (N-3)' | 'Hace 7 días (N-7)'
  phraseIndex: number
  en: string
  es: string
  pronunciationTip: string
}

const SRS_OFFSETS: Array<{
  offset: number
  tag: SrsFlashcard['intervalTag']
}> = [
  { offset: 0, tag: 'Hoy (N)' },
  { offset: 1, tag: 'Ayer (N-1)' },
  { offset: 3, tag: 'Hace 3 días (N-3)' },
  { offset: 7, tag: 'Hace 7 días (N-7)' },
]

/**
 * Builds the Spaced Repetition flashcard deck for day N using
 * key phrases from days N, N-1, N-3, and N-7 (when >= 1).
 */
export function buildSrsDeck(
  dayId: number,
  lessonById: Map<number, DayLesson>,
): SrsFlashcard[] {
  const cards: SrsFlashcard[] = []

  for (const { offset, tag } of SRS_OFFSETS) {
    const targetDayId = dayId - offset
    if (targetDayId < 1) continue
    const lesson = lessonById.get(targetDayId)
    if (!lesson) continue
    lesson.shadowing.forEach((phrase, phraseIndex) => {
      cards.push({
        id: `${dayId}::${targetDayId}::${phraseIndex}`,
        sourceDayId: targetDayId,
        sourceLabel: `Día ${targetDayId}`,
        intervalTag: tag,
        phraseIndex,
        en: phrase.en,
        es: phrase.es,
        pronunciationTip: phrase.pronunciationTip,
      })
    })
  }

  return cards
}
