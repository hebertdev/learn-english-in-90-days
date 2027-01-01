import { safeKeys, validateBackup } from './backup'
import Dexie, { type EntityTable } from 'dexie'
import type {
  AppSettingRecord,
  AudioRecordingRecord,
  BackupPayload,
  BlockKey,
  DayMode,
  DayProgressRecord,
  FlashcardAttemptRecord,
  FlashcardRating,
  FlashcardReviewRecord,
  RecordingKind,
  SurvivalBlockKey,
} from '../types/curriculum'

class DevEnglishDatabase extends Dexie {
  dayProgress!: EntityTable<DayProgressRecord, 'dayId'>
  audioRecordings!: EntityTable<AudioRecordingRecord, 'id'>
  flashcardReviews!: EntityTable<FlashcardReviewRecord, 'id'>
  flashcardAttempts!: EntityTable<FlashcardAttemptRecord, 'id'>
  appSettings!: EntityTable<AppSettingRecord, 'key'>

  constructor() {
    super('DevEnglish90DB')
    this.version(1).stores({
      dayProgress: '&dayId, mode, updatedAt',
      audioRecordings: '&id, dayId, kind, [dayId+kind], createdAt',
      flashcardReviews: '&id, dayId, sourceDayId, status',
      appSettings: '&key',
    })
    this.version(2).stores({ flashcardAttempts: '&id' })
  }
}

export const db = new DevEnglishDatabase()

export function createEmptyDayProgress(dayId: number): DayProgressRecord {
  return {
    dayId,
    mode: 'normal',
    blocksCompleted: {
      block1: false,
      block2: false,
      block3: false,
      block4: false,
    },
    survivalBlocksCompleted: {
      reading: false,
      flashcards: false,
      speaking: false,
    },
    comprehensionAnswers: {},
    personalizationAnswers: {},
    grammarAnswer: '',
    grammarChecked: false,
    grammarCorrect: false,
    updatedAt: Date.now(),
  }
}

export function isDayCompleted(record: DayProgressRecord | undefined): boolean {
  if (!record) return false
  if (record.mode === 'survival') {
    const s = record.survivalBlocksCompleted
    return s.reading && s.flashcards && s.speaking
  }
  const b = record.blocksCompleted
  return b.block1 && b.block2 && b.block3 && b.block4
}

export function getMaxUnlockedDay(progress: Map<number, DayProgressRecord>): number {
  let day = 1
  while (day < 90 && isDayCompleted(progress.get(day))) {
    day++
  }
  return day
}

export function hasAnyDayActivity(record: DayProgressRecord | undefined, recordingCount = 0): boolean {
  if (recordingCount > 0) return true
  if (!record) return false
  const b = record.blocksCompleted
  const s = record.survivalBlocksCompleted
  if (b.block1 || b.block2 || b.block3 || b.block4) return true
  if (s.reading || s.flashcards || s.speaking) return true
  if (Object.values(record.comprehensionAnswers).some((v) => v.trim().length > 0)) {
    return true
  }
  if (Object.values(record.personalizationAnswers).some((v) => v.trim().length > 0)) {
    return true
  }
  if (record.grammarAnswer.trim().length > 0 || record.grammarChecked) return true
  return false
}

export async function getOrCreateDayProgress(dayId: number): Promise<DayProgressRecord> {
  const existing = await db.dayProgress.get(dayId)
  if (existing) return existing
  const fresh = createEmptyDayProgress(dayId)
  await db.dayProgress.put(fresh)
  return fresh
}

export async function updateDayProgress(
  dayId: number,
  updater: (current: DayProgressRecord) => DayProgressRecord,
): Promise<DayProgressRecord> {
  return db.transaction('rw', db.dayProgress, async () => {
    const current = (await db.dayProgress.get(dayId)) ?? createEmptyDayProgress(dayId)
    const updated = updater({
      ...current,
      blocksCompleted: { ...current.blocksCompleted },
      survivalBlocksCompleted: { ...current.survivalBlocksCompleted },
      comprehensionAnswers: { ...current.comprehensionAnswers },
      personalizationAnswers: { ...current.personalizationAnswers },
    })
    const now = Date.now()
    updated.updatedAt = now
    if (isDayCompleted(updated)) {
      updated.completedAt = updated.completedAt ?? now
    } else {
      updated.completedAt = undefined
    }
    await db.dayProgress.put(updated)
    return updated
  })
}

export async function setDayMode(dayId: number, mode: DayMode): Promise<DayProgressRecord> {
  return updateDayProgress(dayId, (curr) => ({ ...curr, mode }))
}

export async function toggleNormalBlock(dayId: number, block: BlockKey): Promise<DayProgressRecord> {
  return updateDayProgress(dayId, (curr) => ({
    ...curr,
    blocksCompleted: {
      ...curr.blocksCompleted,
      [block]: !curr.blocksCompleted[block],
    },
  }))
}

export async function toggleSurvivalBlock(
  dayId: number,
  block: SurvivalBlockKey,
): Promise<DayProgressRecord> {
  return updateDayProgress(dayId, (curr) => ({
    ...curr,
    survivalBlocksCompleted: {
      ...curr.survivalBlocksCompleted,
      [block]: !curr.survivalBlocksCompleted[block],
    },
  }))
}

export function buildRecordingId(dayId: number, kind: RecordingKind, phraseIndex: number): string {
  return kind !== 'shadowing' ? `day-${dayId}-${kind}` : `day-${dayId}-shadow-${phraseIndex}`
}

export async function saveAudioRecording(params: {
  dayId: number
  kind: RecordingKind
  phraseIndex: number
  blob: Blob
  mimeType: string
  durationSeconds: number
  label: string
}): Promise<AudioRecordingRecord> {
  const id = buildRecordingId(params.dayId, params.kind, params.phraseIndex)
  const record: AudioRecordingRecord = {
    id,
    dayId: params.dayId,
    kind: params.kind,
    phraseIndex: params.phraseIndex,
    blob: params.blob,
    mimeType: params.mimeType,
    durationSeconds: params.durationSeconds,
    createdAt: Date.now(),
    label: params.label,
  }
  await db.audioRecordings.put(record)
  return record
}

export async function deleteAudioRecording(id: string): Promise<void> {
  await db.audioRecordings.delete(id)
}

export async function saveFeedback(rec: AudioRecordingRecord, feedback: AudioRecordingRecord['feedback']) {
  await db.transaction('rw', db.audioRecordings, async () => {
    if ((await db.audioRecordings.get(rec.id))?.createdAt === rec.createdAt)
      await db.audioRecordings.update(rec.id, { feedback })
  })
}

export async function saveFlashcardReview(params: {
  dayId: number
  sourceDayId: number
  phraseIndex: number
  status: FlashcardRating
}): Promise<FlashcardReviewRecord> {
  const id = `${params.dayId}::${params.sourceDayId}::${params.phraseIndex}`
  const existing = await db.flashcardReviews.get(id)
  const record: FlashcardReviewRecord = {
    id,
    dayId: params.dayId,
    sourceDayId: params.sourceDayId,
    phraseIndex: params.phraseIndex,
    status: params.status,
    reviewCount: (existing?.reviewCount ?? 0) + 1,
    updatedAt: Date.now(),
  }
  await db.flashcardReviews.put(record)
  return record
}

export async function updateFlashcardAttempt(
  id: string,
  update: (current: FlashcardAttemptRecord) => FlashcardAttemptRecord | undefined,
) {
  return db.transaction('rw', db.flashcardAttempts, async () => {
    const current = (await db.flashcardAttempts.get(id)) ?? { id }
    const next = update(current)
    if (next) await db.flashcardAttempts.put(next)
    return next
  })
}

export async function setAppSetting(key: string, value: string): Promise<void> {
  await db.appSettings.put({ key, value })
}

export async function deleteAppSetting(key: string): Promise<void> {
  await db.appSettings.delete(key)
}

export async function exportProgressBackup(): Promise<BackupPayload> {
  const [dayProgress, flashcardReviews, rawSettings] = await Promise.all([
    db.dayProgress.toArray(),
    db.flashcardReviews.toArray(),
    db.appSettings.toArray(),
  ])
  const appSettings = rawSettings.filter((s) => safeKeys.includes(s.key))
  return {
    app: 'DevEnglish 90',
    version: 1,
    exportedAt: new Date().toISOString(),
    dayProgress,
    flashcardReviews,
    appSettings,
  }
}

export async function importProgressBackup(raw: unknown): Promise<{
  daysImported: number
  reviewsImported: number
  settingsImported: number
}> {
  validateBackup(raw)
  const { dayProgress: validDays, flashcardReviews: validReviews, appSettings: validSettings } = raw
  await db.transaction('rw', db.dayProgress, db.flashcardReviews, db.appSettings, async () => {
    if (validDays.length > 0) await db.dayProgress.bulkPut(validDays)
    if (validReviews.length > 0) await db.flashcardReviews.bulkPut(validReviews)
    if (validSettings.length > 0) await db.appSettings.bulkPut(validSettings)
  })

  return {
    daysImported: validDays.length,
    reviewsImported: validReviews.length,
    settingsImported: validSettings.length,
  }
}
