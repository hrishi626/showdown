import { Link } from 'react-router-dom'
export default function NotFound() {
  return (
    <div className="pt-16">
      <h1 className="display text-6xl">404</h1>
      <p className="mt-4 text-zinc-300">That page does not exist.</p>
      <Link to="/" className="mt-6 inline-block rounded-lg bg-lime px-6 py-3 font-extrabold text-ink-950">Back to home</Link>
    </div>
  )
}
