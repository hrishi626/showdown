import type { Question } from '../types'
import { SHOWS } from '../types'
import { QUESTIONS } from '../data/questions'
import { hashString, mulberry32, shuffle } from './rng'

const ORDER = { easy: 0, medium: 1, hard: 2 } as const

/** Current calendar date in India (Asia/Kolkata), as YYYY-MM-DD. */
export function istDateId(now = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(now)
}

/**
 * Deterministic 7-question set for a date id: one question per show plus one extra,
 * so every player on the same date gets the same set. Sorted easy -> hard.
 * (Milestone 3/5 replaces this with server-published daily_challenges.)
 */
export function dailyQuestions(dateId: string, bank: Question[] = QUESTIONS): Question[] {
  const rand = mulberry32(hashString(dateId))
  const picked: Question[] = []
  for (const show of SHOWS) {
    const pool = shuffle(bank.filter((q) => q.show === show), rand)
    if (pool[0]) picked.push(pool[0])
  }
  const rest = shuffle(bank.filter((q) => !picked.includes(q)), rand)
  if (rest[0]) picked.push(rest[0])
  return picked.sort((a, b) => ORDER[a.difficulty] - ORDER[b.difficulty])
}

/** Endless: avoid recently seen ids; difficulty ramps up with the number answered. */
export function nextEndless(answered: number, recent: string[], rand = Math.random, bank: Question[] = QUESTIONS): Question {
  const target = answered < 4 ? 'easy' : answered < 10 ? 'medium' : 'hard'
  const fresh = bank.filter((q) => !recent.includes(q.id))
  const pool = fresh.length ? fresh : bank.filter((q) => q.id !== recent[recent.length - 1])
  const preferred = pool.filter((q) => q.difficulty === target)
  const from = preferred.length && rand() < 0.7 ? preferred : pool
  return from[Math.floor(rand() * from.length)]
}
