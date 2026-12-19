export const SHOWS = [
  'Friends',
  'The Office (US)',
  'Brooklyn Nine-Nine',
  'How I Met Your Mother',
  'Modern Family',
  'The Big Bang Theory',
] as const
export type Show = (typeof SHOWS)[number]

export type Difficulty = 'easy' | 'medium' | 'hard'
export type QuestionFormat = 'multiple_choice' // extensible: 'text', 'ordering', ...
export type ValidationStatus = 'unverified_draft' | 'verified' | 'rejected'

export interface Question {
  id: string
  show: Show
  format: QuestionFormat
  text: string
  options: string[]
  correctIndex: number
  explanation: string
  difficulty: Difficulty
  category: string
  source: string
  /** Estimated share of players who answer correctly. Provisional until real data exists. */
  provisionalCorrectRate: number
  rarityIsProvisional: true
  validation: ValidationStatus
  createdAt: string
}

export interface AnswerResult {
  questionId: string
  chosenIndex: number
  correct: boolean
  points: number
}
