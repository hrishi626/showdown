import { describe, expect, it } from 'vitest'
import { scoreAnswer, maxPossible } from './scoring'

describe('scoreAnswer', () => {
  it('gives zero for incorrect answers regardless of rarity', () => {
    expect(scoreAnswer(false, 'hard', 0.05)).toBe(0)
  })
  it('rewards rarer correct answers more', () => {
    expect(scoreAnswer(true, 'medium', 0.12)).toBeGreaterThan(scoreAnswer(true, 'medium', 0.9))
  })
  it('rewards harder questions more at equal rarity', () => {
    expect(scoreAnswer(true, 'hard', 0.5)).toBeGreaterThan(scoreAnswer(true, 'easy', 0.5))
  })
  it('caps the bonus by clamping the rate', () => {
    expect(scoreAnswer(true, 'easy', 0)).toBe(maxPossible('easy'))
    expect(scoreAnswer(true, 'easy', 1)).toBe(scoreAnswer(true, 'easy', 0.95))
  })
})
