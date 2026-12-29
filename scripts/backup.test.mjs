import test from 'node:test'
import assert from 'node:assert/strict'
import { lessons } from './lesson-data.mjs'
const { validateBackup, recordingsSchema } = await import('../src/db/backup.ts')
const { createEmptyDayProgress, getMaxUnlockedDay } = await import('../src/db/database.ts')
const day = createEmptyDayProgress(1)
const valid = {
  app: 'DevEnglish 90',
  version: 1,
  exportedAt: new Date().toISOString(),
  dayProgress: [day],
  flashcardReviews: [],
  appSettings: [],
}

test('Respaldo: comprueba toda la copia antes de escribir', () => {
  assert.doesNotThrow(() => validateBackup(valid))
  for (const patch of [
    { version: 2 },
    { dayProgress: [day, day] },
    { appSettings: [{ key: 'startDate', value: '2027-02-30' }] },
    { appSettings: [{ key: 'geminiApiKey', value: 'privada' }] },
    { dayProgress: [{ ...day, feedback: { q1: null } }] },
    { dayProgress: [{ ...day, dayId: 91 }] },
    { flashcardReviews: [{ dayId: 1, status: 'x' }] },
  ])
    assert.throws(() => validateBackup({ ...valid, ...patch }))
})
test('Grabaciones: nombre, tamaño y duplicados', () => {
  const rec = {
    id: 'day-1-speaking',
    dayId: 1,
    kind: 'speaking',
    phraseIndex: -1,
    createdAt: 1,
    size: 42,
    durationSeconds: 1,
    label: 'Test',
    mimeType: 'audio/webm;codecs=opus',
  }
  assert(recordingsSchema.safeParse([rec]).success)
  for (const items of [
    [rec, rec],
    [{ ...rec, size: 0 }],
    [{ ...rec, dayId: 3 }],
    [{ ...rec, size: 100000001 }],
  ])
    assert(!recordingsSchema.safeParse(items).success)
})
test('Metas bilingües disponibles y desbloqueo independiente del diagnóstico', () => {
  assert.equal(lessons.length, 91)
  for (const lesson of lessons) {
    assert(lesson.personalization[0].exampleEs.trim())
    assert(lesson.speaking.promptEs.trim())
  }
  const progress = new Map()
  for (let id = 1; id <= 90; id++) {
    assert.equal(getMaxUnlockedDay(progress), id)
    const record = createEmptyDayProgress(id)
    record.blocksCompleted = { block1: true, block2: true, block3: true, block4: true }
    progress.set(id, record)
  }
  assert.equal(getMaxUnlockedDay(progress), 90)
})
