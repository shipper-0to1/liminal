import { Link } from '@tanstack/react-router'
import { ThemeToggle } from './ThemeToggle'
import { Compass, Plus } from 'lucide-react'

export function Header() {
  return (
    <header
      className="sticky top-0 z-50 border-b border-[var(--line)]"
      style={{ background: 'var(--header-bg)', backdropFilter: 'blur(16px)' }}
    >
      <div className="page flex h-14 items-center justify-between !py-0 !pb-0">
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--line)] bg-[var(--surface)] text-[var(--accent)] transition group-hover:border-[var(--accent-dim)]">
            <Compass size={16} strokeWidth={1.75} />
          </div>
          <span className="display text-lg tracking-tight text-[var(--ink)]">
            Liminal
          </span>
        </Link>

        <nav className="flex items-center gap-2">
          <Link
            to="/explore"
            className="btn btn-ghost !py-1.5 !px-3.5 text-sm"
          >
            Explore
          </Link>
          <Link
            to="/create"
            className="btn btn-fluorescent !py-1.5 !px-3.5 text-sm"
          >
            <Plus size={15} strokeWidth={2} />
            Create
          </Link>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  )
}
