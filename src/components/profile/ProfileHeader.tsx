import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Avatar } from '../common/Avatar'
import { ProcessScoreBadge } from '../common/ProcessScoreBadge'
import { formatMs } from '../../utils/format'
import { useProcessScoreSeries } from '../../hooks/useProcessScoreSeries'
import type { EnrichedSession, Stats } from '../../api/types'

export interface ProfileHeaderProps {
  username: string
  stats: Stats
  sessions: EnrichedSession[]
}

export function ProfileHeader({ username, stats, sessions }: ProfileHeaderProps) {
  const { current } = useProcessScoreSeries(sessions)
  const navigate = useNavigate()
  const [showCompareInput, setShowCompareInput] = useState(false)
  const [compareUsername, setCompareUsername] = useState('')

  const attemptedCount = new Set(sessions.map((s) => s.problemSlug)).size
  const acceptedCount = new Set(sessions.filter((s) => s.verdict === 'Accepted').map((s) => s.problemSlug)).size
  const totalActiveMs = stats.avgActiveMs * stats.totalSessions

  const handleCompareSubmit = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = compareUsername.trim()
    if (!trimmed) return
    navigate(`/compare/${username}/${trimmed}`)
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Avatar username={username} size={56} />
          <div>
            <h1 className="text-xl font-semibold text-slate-900">{username}</h1>
            <p className="text-sm text-slate-500">
              {stats.totalSessions} sessions · {formatMs(totalActiveMs)} active time
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          {showCompareInput ? (
            <form onSubmit={handleCompareSubmit} className="flex items-center gap-2">
              <label htmlFor="compare-username" className="sr-only">
                Username to compare
              </label>
              <input
                id="compare-username"
                type="text"
                autoFocus
                placeholder="Username to compare"
                value={compareUsername}
                onChange={(e) => setCompareUsername(e.target.value)}
                className="w-44 rounded-md border border-slate-300 px-3 py-1.5 text-sm"
              />
              <button
                type="submit"
                className="rounded-md bg-slate-900 px-3 py-1.5 text-sm font-medium text-white hover:bg-slate-800"
              >
                Compare
              </button>
            </form>
          ) : (
            <button
              type="button"
              aria-expanded={showCompareInput}
              onClick={() => setShowCompareInput(true)}
              className="rounded-md border border-slate-300 px-3 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Compare with…
            </button>
          )}
          <ProcessScoreBadge score={current.score} sampleSize={current.sampleSize} size="lg" />
        </div>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-100 pt-4 sm:grid-cols-4">
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Attempted</dt>
          <dd className="text-lg font-semibold text-slate-900">{attemptedCount}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Accepted</dt>
          <dd className="text-lg font-semibold text-slate-900">{acceptedCount}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Total Sessions</dt>
          <dd className="text-lg font-semibold text-slate-900">{stats.totalSessions}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Active Time</dt>
          <dd className="text-lg font-semibold text-slate-900">{formatMs(totalActiveMs)}</dd>
        </div>
      </dl>
    </div>
  )
}
