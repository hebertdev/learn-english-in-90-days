import type { DayLesson } from '../types/curriculum'
import { week1Lessons } from './week1'
import { week2Lessons } from './week2'
import { week3Lessons } from './week3'
import { week4Lessons } from './week4'
import { week5Lessons } from './week5'
import { week6Lessons } from './week6'
import { week7Lessons } from './week7'
import { week8Lessons } from './week8'
import { week9Lessons } from './week9'
import { week10Lessons } from './week10'
import { week11Lessons } from './week11'
import { week12Lessons } from './week12'
import { week13Lessons } from './week13'

export const CURRICULUM_LESSONS: DayLesson[] = [
  ...week1Lessons,
  ...week2Lessons,
  ...week3Lessons,
  ...week4Lessons,
  ...week5Lessons,
  ...week6Lessons,
  ...week7Lessons,
  ...week8Lessons,
  ...week9Lessons,
  ...week10Lessons,
  ...week11Lessons,
  ...week12Lessons,
  ...week13Lessons,
].sort((a, b) => a.dayId - b.dayId)

export const LESSON_BY_ID = new Map<number, DayLesson>(
  CURRICULUM_LESSONS.map((lesson) => [lesson.dayId, lesson]),
)
