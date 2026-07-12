import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Avatar } from '../common/Avatar'
import { ProcessScoreBadge } from '../common/ProcessScoreBadge'
import { LoadingState } from '../common/LoadingState'
import { ErrorState } from '../common/ErrorState'
import { EmptyState } from '../common/EmptyState'
import { StatCardsRow } from '../profile/overview/StatCardsRow'
import { DifficultyBarSection } from '../profile/overview/DifficultyBarSection'
import { ChartContainer } from '../charts/ChartContainer'
import { ActivityHeatmap, type HeatmapValue } from '../charts/ActivityHeatmap'
import { useUserStats } from '../../hooks/api/useUserStats'
import { useUserSessions } from '../../hooks/api/useUserSessions'
import { useProcessScoreSeries } from '../../hooks/useProcessScoreSeries'

const DAY_MS = 24 * 60 * 60 * 1000

/** One side of the /compare page — fetches its own stats/sessions and renders the
 *  same Overview building blocks as ProfilePage (StatCardsRow, ActivityHeatmap,
 *  DifficultyBarSection, ProcessScoreBadge), unmodified. */
export function CompareColumn({ username }: { username: string }) {
  const statsQuery = useUserStats(username)
  const sessionsQuery = useUserSessions(username)
  const { current } = useProcessScoreSeries(sessionsQuery.data?.data)

  const heatmapValues = useMemo<HeatmapValue[]>(() => {
    const sessions = sessionsQuery.data?.data ?? []
    const counts = new Map<string, number>()
    for (const session of sessions) {
      const date = session.startedAt.slice(0, 10)
      counts.set(date, (counts.get(date) ?? 0) + 1)
    }
    return Array.from(counts.entries()).map(([date, count]) => ({ date, count }))
  }, [sessionsQuery.data])

  const today = useMemo(() => new Date(), [])
  const yearAgo = useMemo(() => new Date(today.getTime() - 365 * DAY_MS), [today])

  if (statsQuery.isLoading || sessionsQuery.isLoading) {
    return <LoadingState message={`Loading ${username}'s profile…`} />
  }

  if (statsQuery.isError) {
    return <ErrorState error={statsQuery.error} username={username} />
  }

  if (sessionsQuery.isError) {
    return <ErrorState error={sessionsQuery.error} username={username} />
  }

  const stats = statsQuery.data!.data
  const sessions = sessionsQuery.data!.data

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <Link to={`/${username}`} className="flex items-center gap-3 hover:opacity-80">
          <Avatar username={username} size={44} />
          <span className="text-lg font-semibold text-text-primary">{username}</span>
        </Link>
        <ProcessScoreBadge score={current.score} sampleSize={current.sampleSize} />
      </div>

      {sessions.length === 0 ? (
        <EmptyState message="No sessions recorded yet." />
      ) : (
        <>
          <StatCardsRow stats={stats} />

          <ChartContainer title="Activity" subtitle="Sessions per day, last 12 months" height={180}>
            <ActivityHeatmap values={heatmapValues} startDate={yearAgo} endDate={today} />
          </ChartContainer>

          <DifficultyBarSection stats={stats} sessions={sessions} />
        </>
      )}
    </div>
  )
}
