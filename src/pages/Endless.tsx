import { useRef, useState } from 'react'
import QuestionCard from '../components/QuestionCard'
import { nextEndless } from '../lib/daily'
import { loadBest, saveBest } from '../lib/storage'

interface Stats { score: number; correct: number; wrong: number; streak: number; best: number; answered: number }
const fresh: Stats = { score: 0, correct: 0, wrong: 0, streak: 0, best: 0, answered: 0 }

export default function Endless() {
  const [stats, setStats] = useState<Stats>(fresh)
  const [ended, setEnded] = useState(false)
  const [highScore, setHighScore] = useState(loadBest)
  const recent = useRef<string[]>([])
  const [q, setQ] = useState(() => nextEndless(0, []))
  const [round, setRound] = useState(0)

  function advance(s: Stats) {
    recent.current = [...recent.current, q.id].slice(-10)
    setQ(nextEndless(s.answered, recent.current))
    setRound((r) => r + 1)
  }
  function end() {
    if (stats.score > highScore) { saveBest(stats.score); setHighScore(stats.score) }
    setEnded(true)
  }
  function restart() {
    recent.current = []; setStats(fresh); setEnded(false); setQ(nextEndless(0, [])); setRound((r) => r + 1)
  }

  if (ended) {
    return (
      <div className="pt-6">
        <h1 className="display text-4xl sm:text-6xl">{stats.score} points</h1>
        <p className="mt-3 text-zinc-300">
          {stats.answered} answered · {stats.correct} correct · {stats.wrong} incorrect · best streak {stats.best}
        </p>
        <p className="mt-2 text-zinc-400">Best run on this device: {highScore}</p>
        <button onClick={restart} className="mt-6 rounded-lg bg-lime px-6 py-3 font-extrabold text-ink-950">Play again</button>
      </div>
    )
  }

  return (
    <div className="pt-4">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-sm text-zinc-400">
        <span>Score {stats.score} · Streak {stats.streak} · Best streak {stats.best}</span>
        <span>{stats.correct} correct · {stats.wrong} incorrect · {stats.answered} answered</span>
      </div>
      <QuestionCard
        key={`${q.id}-${round}`}
        question={q}
        nextLabel="Next question"
        onAnswered={(chosen, points) => {
          const ok = chosen === q.correctIndex
          const streak = ok ? stats.streak + 1 : 0
          setStats({ ...stats, score: stats.score + points, correct: stats.correct + (ok ? 1 : 0), wrong: stats.wrong + (ok ? 0 : 1),
            streak, best: Math.max(stats.best, streak), answered: stats.answered + 1 })
        }}
        onNext={() => advance(stats)}
      />
      <button onClick={end} className="mt-5 text-sm font-semibold text-zinc-400 underline hover:text-white">End session</button>
    </div>
  )
}
