import type {
  ExtraPracticeAiResult,
  FlashcardTranslationAiResult,
  GrammarAiResult,
  MonologueAiResult,
  ShadowingAiResult,
  WrittenItemAiFeedback,
  WrittenOutputAiResult,
} from '../services/aiService'

export type CefrLevel = 'A1' | 'A1+' | 'A2' | 'A2+' | 'B1'

export type DayCategory = 'everyday' | 'software'

export type MonthNumber = 1 | 2 | 3

export interface VocabularyItem {
  term: string
  translation: string
  pronunciation: string
  usage: string
}

export interface ReadingSentence {
  en: string
  es: string
}

export interface ShadowingPhrase {
  en: string
  es: string
  pronunciationTip: string
}

export interface ComprehensionQuestion {
  id: string
  question: string
  questionEs: string
  hintEs: string
  sampleAnswer: string
  sampleAnswerEs: string
}

export interface PersonalizationPrompt {
  id: string
  template: string
  instructionEs: string
  example: string
  exampleEs: string
}

export interface SpeakingChallenge {
  title: string
  promptEs: string
  promptEn: string
  durationSeconds: number
  guidingPoints: string[]
  guidingPointsEs: string[]
}

export interface GrammarExample {
  en: string
  es: string
}

export interface GrammarExercise {
  type: 'choice' | 'fill'
  prompt: string
  promptEs: string
  options?: string[]
  answer: string
  acceptedAnswers?: string[]
  feedbackEs: string
}

export interface GrammarTip {
  title: string
  explanationEs: string
  examples: GrammarExample[]
  exercise: GrammarExercise
}

export interface DayLesson {
  dayId: number
  date: string
  month: MonthNumber
  week: number
  level: CefrLevel
  category: DayCategory
  title: string
  topicEs: string
  reading: {
    sentences: ReadingSentence[]
    glossary: VocabularyItem[]
  }
  shadowing: ShadowingPhrase[]
  comprehension: ComprehensionQuestion[]
  personalization: PersonalizationPrompt[]
  speaking: SpeakingChallenge
  grammar: GrammarTip
}

export type DayMode = 'normal' | 'survival'

export type BlockKey = 'block1' | 'block2' | 'block3' | 'block4'

export type SurvivalBlockKey = 'reading' | 'flashcards' | 'speaking'

export interface DayProgressRecord {
  dayId: number
  mode: DayMode
  blocksCompleted: Record<BlockKey, boolean>
  survivalBlocksCompleted: Record<SurvivalBlockKey, boolean>
  comprehensionAnswers: Record<string, string>
  personalizationAnswers: Record<string, string>
  grammarAnswer: string
  grammarChecked: boolean
  grammarCorrect: boolean
  grammarAi?: GrammarAiResult & { source: string }
  updatedAt: number
  completedAt?: number
  written?: WrittenOutputAiResult
  feedback?: Record<string, WrittenItemAiFeedback & { source?: string }>
  reviewSummary?: string
  reviewSummaryBy?: string
  errorCounts?: Record<string, number>
  extra?: ExtraPracticeAiResult
  conversation?: { question: string; answer: string; note: string; verifiedBy?: string }[]
}

export type RecordingKind = 'shadowing' | 'speaking' | 'checkpoint'

export interface AudioRecordingRecord {
  id: string
  dayId: number
  kind: RecordingKind
  phraseIndex: number
  blob: Blob
  mimeType: string
  durationSeconds: number
  createdAt: number
  label: string
  feedback?: { model: string; repeat?: ShadowingAiResult; speech?: MonologueAiResult }
}

export type FlashcardRating = 'remembered' | 'review_more'

export interface FlashcardReviewRecord {
  id: string
  dayId: number
  sourceDayId: number
  phraseIndex: number
  status: FlashcardRating
  reviewCount: number
  updatedAt: number
}

export interface FlashcardAttemptRecord {
  id: string
  written?: { answer: string; revision: number; feedback?: FlashcardTranslationAiResult }
  audio?: { recordingId: string; blob: Blob; feedback?: ShadowingAiResult }
}

export interface AppSettingRecord {
  key: string
  value: string
}

export type DayVisualStatus =
  'completed_normal' | 'completed_survival' | 'in_progress' | 'locked_future' | 'pending'

export interface BackupPayload {
  app: 'DevEnglish 90'
  version: 1
  exportedAt: string
  dayProgress: DayProgressRecord[]
  flashcardReviews: FlashcardReviewRecord[]
  appSettings: AppSettingRecord[]
}
