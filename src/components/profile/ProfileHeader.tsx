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
    <div className="rounded-lg border border-border bg-surface p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Avatar username={username} size={56} />
          <div>
            <h1 className="text-xl font-semibold text-text-primary">{username}</h1>
            <p className="text-sm text-text-secondary">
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
                className="w-44 rounded-md border border-border bg-surface px-3 py-1.5 text-sm text-text-primary"
              />
              <button
                type="submit"
                className="rounded-md bg-accent px-3 py-1.5 text-sm font-semibold text-bg hover:bg-accent-hover"
              >
                Compare
              </button>
            </form>
          ) : (
            <button
              type="button"
              aria-expanded={showCompareInput}
              onClick={() => setShowCompareInput(true)}
              className="rounded-md border border-border px-3 py-1.5 text-sm font-medium text-text-primary hover:bg-surface-hover"
            >
              Compare with…
            </button>
          )}
          <ProcessScoreBadge score={current.score} sampleSize={current.sampleSize} size="lg" />
        </div>
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-4 sm:grid-cols-4">
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-text-secondary">Attempted</dt>
          <dd className="text-lg font-semibold text-text-primary">{attemptedCount}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-text-secondary">Accepted</dt>
          <dd className="text-lg font-semibold text-text-primary">{acceptedCount}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-text-secondary">Total Sessions</dt>
          <dd className="text-lg font-semibold text-text-primary">{stats.totalSessions}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-text-secondary">Active Time</dt>
          <dd className="text-lg font-semibold text-text-primary">{formatMs(totalActiveMs)}</dd>
        </div>
      </dl>
    </div>
  )
}
