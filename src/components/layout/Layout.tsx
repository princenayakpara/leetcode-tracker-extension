import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-bg">
      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <Link to="/" className="text-sm font-semibold text-text-primary">
            LeetCode Process Tracker
          </Link>
          <Link to="/leaderboard" className="text-sm font-medium text-text-secondary hover:text-text-primary">
            Leaderboard
          </Link>
        </div>
      </header>
      <main>{children}</main>
    </div>
  )
}
