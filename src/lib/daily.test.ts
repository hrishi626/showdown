import { describe, expect, it } from 'vitest'
import { dailyQuestions, nextEndless } from './daily'
import { QUESTIONS } from '../data/questions'
import { SHOWS } from '../types'

describe('dailyQuestions', () => {
  it('returns 7 questions, identical for the same date', () => {
    const a = dailyQuestions('2026-12-19'), b = dailyQuestions('2026-12-19')
    expect(a).toHaveLength(7)
    expect(a.map((q) => q.id)).toEqual(b.map((q) => q.id))
  })
  it('covers all six shows', () => {
    expect(new Set(dailyQuestions('2026-12-20').map((q) => q.show)).size).toBe(6)
  })
  it('never uses a show outside the supported six', () => {
    expect(QUESTIONS.every((q) => (SHOWS as readonly string[]).includes(q.show))).toBe(true)
  })
})
describe('nextEndless', () => {
  it('avoids recently seen questions', () => {
    const recent = QUESTIONS.slice(0, 10).map((q) => q.id)
    for (let i = 0; i < 50; i++) expect(recent).not.toContain(nextEndless(3, recent).id)
  })
})
