import { Link } from 'react-router-dom'
import { SHOWS } from '../types'

export default function Landing() {
  return (
    <div className="pt-10 sm:pt-20">
      <h1 className="display text-5xl sm:text-8xl">
        Know the deep cuts.<br />Score like it.
      </h1>
      <p className="mt-6 max-w-xl text-lg text-zinc-300">
        Sitcom trivia where a correct answer that few players get is worth far more than the one everybody knows.
        Seven questions a day, the same for everyone.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link to="/daily" className="rounded-lg bg-lime px-7 py-3.5 font-extrabold text-ink-950 hover:bg-lime-dim">Play today&rsquo;s Daily</Link>
        <Link to="/endless" className="rounded-lg border border-ink-600 px-7 py-3.5 font-bold hover:border-lime">Try Endless</Link>
      </div>

      <section className="mt-20 grid gap-4 sm:grid-cols-3">
        <div className="rounded-card border border-ink-700 bg-ink-900/70 p-5">
          <h2 className="font-extrabold">Rarity pays</h2>
          <p className="mt-2 text-zinc-400">Points scale with how few players get a question right. Wrong answers never earn a bonus.</p>
        </div>
        <div className="rounded-card border border-ink-700 bg-ink-900/70 p-5">
          <h2 className="font-extrabold">One daily attempt</h2>
          <p className="mt-2 text-zinc-400">Everyone gets the same seven questions each day, reset at midnight India time.</p>
        </div>
        <div className="rounded-card border border-ink-700 bg-ink-900/70 p-5">
          <h2 className="font-extrabold">Endless</h2>
          <p className="mt-2 text-zinc-400">Keep going as the questions get harder. Your best run is saved on this device.</p>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="font-extrabold">The six shows</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {SHOWS.map((s) => (
            <li key={s} className="rounded-md border border-ink-600 bg-ink-800 px-3 py-1.5 text-sm font-semibold">{s}</li>
          ))}
        </ul>
      </section>
    </div>
  )
}
