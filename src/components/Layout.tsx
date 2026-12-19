import { NavLink, Outlet, Link } from 'react-router-dom'

const link = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-2 rounded-md text-sm font-semibold ${isActive ? 'text-lime' : 'text-zinc-300 hover:text-white'}`

export default function Layout() {
  return (
    <div className="mx-auto flex min-h-screen max-w-5xl flex-col px-4">
      <header className="flex items-center justify-between py-5">
        <Link to="/" className="display text-2xl text-white">SHOWDOWN</Link>
        <nav className="flex gap-1">
          <NavLink to="/daily" className={link}>Daily</NavLink>
          <NavLink to="/endless" className={link}>Endless</NavLink>
        </nav>
      </header>
      <main className="flex-1 pb-16"><Outlet /></main>
      <footer className="border-t border-ink-700 py-6 text-sm text-zinc-500">
        Unofficial fan trivia. Not affiliated with any show or network.
      </footer>
    </div>
  )
}
