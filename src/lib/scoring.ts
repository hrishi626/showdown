import type { Difficulty } from '../types'

export const BASE_POINTS: Record<Difficulty, number> = { easy: 100, medium: 150, hard: 250 }
export const MIN_RATE = 0.05
export const MAX_RATE = 0.95
export const RARITY_MULTIPLIER = 1.5

/**
 * Transparent scoring:
 *   incorrect            -> 0 (never any rarity bonus)
 *   correct              -> base(difficulty) + round(base * (1 - rate) * 1.5)
 * where `rate` is the share of players answering correctly, clamped to [0.05, 0.95]
 * so the maximum is base * 2.425 and the minimum correct score is base * 1.075.
 */
export function scoreAnswer(correct: boolean, difficulty: Difficulty, correctRate: number): number {
  if (!correct) return 0
  const rate = Math.min(MAX_RATE, Math.max(MIN_RATE, correctRate))
  const base = BASE_POINTS[difficulty]
  return base + Math.round(base * (1 - rate) * RARITY_MULTIPLIER)
}

export function maxPossible(difficulty: Difficulty): number {
  return scoreAnswer(true, difficulty, MIN_RATE)
}
