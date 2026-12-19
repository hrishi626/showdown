import type { AnswerResult } from '../types'

// Temporary local persistence. Milestone 3 replaces this with server-side saved attempts.
const key = (dateId: string) => `showdown:daily:${dateId}`
export function loadDaily(dateId: string): AnswerResult[] {
  try { return JSON.parse(localStorage.getItem(key(dateId)) ?? '[]') } catch { return [] }
}
export function saveDaily(dateId: string, results: AnswerResult[]) {
  try { localStorage.setItem(key(dateId), JSON.stringify(results)) } catch { /* storage unavailable */ }
}
export function loadBest(): number {
  try { return Number(localStorage.getItem('showdown:endless:best') ?? 0) } catch { return 0 }
}
export function saveBest(n: number) {
  try { localStorage.setItem('showdown:endless:best', String(n)) } catch { /* ignore */ }
}
