import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Avatar } from '../common/Avatar'
import { ProcessScoreBadge } from '../common/ProcessScoreBadge'
import { LoadingState } from '../common/LoadingState'
import { ErrorState } from '../common/ErrorState'
import { OverviewTab } from '../profile/OverviewTab'
import { useUserStats } from '../../hooks/api/useUserStats'
import { useUserSessions } from '../../hooks/api/useUserSessions'
import { useProcessScoreSeries } from '../../hooks/useProcessScoreSeries'
import type { Difficulty } from '../../api/types'
import { SAMPLE_USERNAME } from './constants'

/** Embeds the real OverviewTab (StatCards/Heatmap/DifficultyBars/ProcessScoreTrend),
 *  unmodified, fed by the same hooks the profile page uses — so a visitor sees the
 *  actual working demo, not a mockup, before installing anything. */
export function SampleProfileSection() {
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all')
  const statsQuery = useUserStats(SAMPLE_USERNAME)
  const sessionsQuery = useUserSessions(SAMPLE_USERNAME)
  const { current } = useProcessScoreSeries(sessionsQuery.data?.data)

  return (
    <div id="sample-profile" className="scroll-mt-6 py-10">
      <div className="text-center">
        <h2 className="text-xl font-semibold text-text-primary">A real profile, before you install anything</h2>
        <p className="mt-1 text-sm text-text-secondary">
          This is a live sample profile rendered with the same components every user gets.
        </p>
      </div>

      <div className="mt-6 rounded-lg border border-border bg-surface p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link to={`/${SAMPLE_USERNAME}`} className="flex items-center gap-3 hover:opacity-80">
            <Avatar username={SAMPLE_USERNAME} size={48} />
            <div>
              <p className="text-base font-semibold text-text-primary">{SAMPLE_USERNAME}</p>
              <p className="text-xs text-text-secondary">Sample profile</p>
            </div>
          </Link>
          <div className="flex items-center gap-3">
            <ProcessScoreBadge score={current.score} sampleSize={current.sampleSize} />
            <Link
              to={`/${SAMPLE_USERNAME}`}
              className="rounded-md border border-border px-3 py-1.5 text-sm font-medium text-text-primary hover:bg-surface-hover"
            >
              View full profile
            </Link>
          </div>
        </div>

        <div className="mt-2">
          {statsQuery.isLoading || sessionsQuery.isLoading ? (
            <LoadingState message="Loading sample profile…" />
          ) : statsQuery.isError ? (
            <ErrorState error={statsQuery.error} username={SAMPLE_USERNAME} />
          ) : sessionsQuery.isError ? (
            <ErrorState error={sessionsQuery.error} username={SAMPLE_USERNAME} />
          ) : statsQuery.isSuccess && sessionsQuery.isSuccess ? (
            <OverviewTab
              stats={statsQuery.data.data}
              sessions={sessionsQuery.data.data}
              difficulty={difficulty}
              onDifficultyChange={setDifficulty}
            />
          ) : null}
        </div>
      </div>
    </div>
  )
}
