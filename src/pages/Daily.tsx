import { useMemo, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import QuestionCard from '../components/QuestionCard'
import { dailyQuestions, istDateId } from '../lib/daily'
import { loadDaily, saveDaily } from '../lib/storage'
import type { AnswerResult } from '../types'

export default function Daily() {
  const dateId = useMemo(() => istDateId(), [])
  const questions = useMemo(() => dailyQuestions(dateId), [dateId])
  const [results, setResults] = useState<AnswerResult[]>(() => loadDaily(dateId))
  const pendingRef = useRef<AnswerResult[] | null>(null)
  const index = results.length
  const finished = index >= questions.length
  const total = results.reduce((s, r) => s + r.points, 0)

  if (finished) {
    const correct = results.filter((r) => r.correct).length
    return (
      <div className="pt-6">
        <h1 className="display text-4xl sm:text-6xl">{total} points</h1>
        <p className="mt-3 text-zinc-300">{correct} of {questions.length} correct · Daily {dateId}</p>
        <ul className="mt-8 grid gap-2">
          {questions.map((q, i) => (
            <li key={q.id} className="flex items-center justify-between rounded-lg border border-ink-700 bg-ink-900/70 px-4 py-3">
              <span className="pr-4">{q.show}</span>
              <span className={results[i].correct ? 'font-bold text-lime' : 'text-zinc-500'}>{results[i].points}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-zinc-500">Saved on this device. Account-based attempts and leaderboards arrive with the Supabase milestone.</p>
        <Link to="/endless" className="mt-6 inline-block rounded-lg bg-lime px-6 py-3 font-extrabold text-ink-950">Keep playing in Endless</Link>
      </div>
    )
  }

  const q = questions[index]
  return (
    <div className="pt-4">
      <p className="mb-4 text-sm text-zinc-400">Question {index + 1} of {questions.length} · {total} points</p>
      <QuestionCard
        key={q.id}
        question={q}
        nextLabel={index === questions.length - 1 ? 'See results' : 'Next question'}
        onAnswered={(chosen, points) => {
          // Persist immediately so a refresh cannot reset the attempt.
          const next = [...results, { questionId: q.id, chosenIndex: chosen, correct: chosen === q.correctIndex, points }]
          saveDaily(dateId, next)
          pendingRef.current = next
        }}
        onNext={() => {
          if (pendingRef.current) setResults(pendingRef.current)
          pendingRef.current = null
        }}
      />
    </div>
  )
}
