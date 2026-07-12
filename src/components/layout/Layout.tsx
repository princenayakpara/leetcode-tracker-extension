import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

// NOTE: no /leaderboard nav link yet — that route doesn't exist in this slice, and
// since it would otherwise collide with the /:username catch-all route, add the link
// back only once /leaderboard is actually registered in App.tsx.
export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#f9f9f7]">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center px-6 py-3">
          <Link to="/" className="text-sm font-semibold text-slate-900">
            LeetCode Process Tracker
          </Link>
        </div>
      </header>
      <main>{children}</main>
    </div>
  )
}
