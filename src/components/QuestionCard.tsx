import { useState } from 'react'
import type { Question } from '../types'
import { scoreAnswer } from '../lib/scoring'

interface Props {
  question: Question
  onAnswered: (chosenIndex: number, points: number) => void
  onNext: () => void
  nextLabel: string
}

export default function QuestionCard({ question, onAnswered, onNext, nextLabel }: Props) {
  const [chosen, setChosen] = useState<number | null>(null)
  const done = chosen !== null

  function pick(i: number) {
    if (done) return
    setChosen(i)
    onAnswered(i, scoreAnswer(i === question.correctIndex, question.difficulty, question.provisionalCorrectRate))
  }

  return (
    <section className="rounded-card border border-ink-600 bg-ink-900/80 p-5 sm:p-7">
      <p className="text-sm text-lime">{question.show} · {question.difficulty}</p>
      <h2 className="mt-3 text-xl sm:text-2xl font-bold leading-snug">{question.text}</h2>
      <div className="mt-6 grid gap-3">
        {question.options.map((opt, i) => {
          const isRight = done && i === question.correctIndex
          const isWrong = done && i === chosen && i !== question.correctIndex
          return (
            <button
              key={opt}
              onClick={() => pick(i)}
              disabled={done}
              className={[
                'text-left rounded-lg border px-4 py-3.5 font-semibold transition-colors',
                isRight ? 'border-lime bg-lime/15 text-lime' : isWrong ? 'border-red-400 bg-red-500/10 text-red-300' : 'border-ink-600 bg-ink-800 hover:border-lime/60 disabled:opacity-60',
              ].join(' ')}
            >
              {opt}
            </button>
          )
        })}
      </div>
      {done && (
        <div className="mt-6">
          <p className="text-zinc-300">{question.explanation}</p>
          <button onClick={onNext} className="mt-5 rounded-lg bg-lime px-6 py-3 font-extrabold text-ink-950 hover:bg-lime-dim">{nextLabel}</button>
        </div>
      )}
    </section>
  )
}
