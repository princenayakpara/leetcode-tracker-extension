import { useMemo } from 'react'
import { StatCardsRow } from './overview/StatCardsRow'
import { DifficultyBarSection } from './overview/DifficultyBarSection'
import { ProcessScoreTrendSection } from './overview/ProcessScoreTrendSection'
import { ChartContainer } from '../charts/ChartContainer'
import { ActivityHeatmap, type HeatmapValue } from '../charts/ActivityHeatmap'
import { EmptyState } from '../common/EmptyState'
import type { Difficulty, EnrichedSession, Stats } from '../../api/types'

export interface OverviewTabProps {
  stats: Stats
  sessions: EnrichedSession[]
  difficulty: Difficulty | 'all'
  onDifficultyChange: (difficulty: Difficulty | 'all') => void
}

const DAY_MS = 24 * 60 * 60 * 1000

export function OverviewTab({ stats, sessions, difficulty, onDifficultyChange }: OverviewTabProps) {
  const heatmapValues = useMemo<HeatmapValue[]>(() => {
    const counts = new Map<string, number>()
    for (const session of sessions) {
      const date = session.startedAt.slice(0, 10)
      counts.set(date, (counts.get(date) ?? 0) + 1)
    }
    return Array.from(counts.entries()).map(([date, count]) => ({ date, count }))
  }, [sessions])

  const today = useMemo(() => new Date(), [])
  const yearAgo = useMemo(() => new Date(today.getTime() - 365 * DAY_MS), [today])

  if (sessions.length === 0) {
    return (
      <div className="py-6">
        <EmptyState message="No sessions recorded yet." />
      </div>
    )
  }

  return (
    <div className="space-y-6 py-6">
      <StatCardsRow stats={stats} />

      <ChartContainer title="Activity" subtitle="Sessions per day, last 12 months" height={180}>
        <ActivityHeatmap values={heatmapValues} startDate={yearAgo} endDate={today} />
      </ChartContainer>

      <DifficultyBarSection stats={stats} sessions={sessions} />

      <ProcessScoreTrendSection sessions={sessions} difficulty={difficulty} onDifficultyChange={onDifficultyChange} />
    </div>
  )
}
