import { useMemo } from 'react'
import { ChartContainer } from '../../charts/ChartContainer'
import { TimeSeriesLineChart } from '../../charts/TimeSeriesLineChart'
import { PROCESS_SCORE_LINE_COLOR } from '../../charts/chartTheme'
import { FilterSelect } from '../../common/FilterBar'
import { DIFFICULTY_ORDER } from '../../../utils/difficulty'
import { useProcessScoreSeries } from '../../../hooks/useProcessScoreSeries'
import type { Difficulty, EnrichedSession } from '../../../api/types'

export interface ProcessScoreTrendSectionProps {
  sessions: EnrichedSession[]
  difficulty: Difficulty | 'all'
  onDifficultyChange: (difficulty: Difficulty | 'all') => void
}

/** Difficulty filter here is shared with the Sessions tab via useProfileFilters. */
export function ProcessScoreTrendSection({ sessions, difficulty, onDifficultyChange }: ProcessScoreTrendSectionProps) {
  const filtered = useMemo(
    () => (difficulty === 'all' ? sessions : sessions.filter((s) => s.difficulty === difficulty)),
    [sessions, difficulty],
  )
  const { series } = useProcessScoreSeries(filtered)

  return (
    <ChartContainer
      title="Process Score Trend"
      legend={
        <FilterSelect
          label="Difficulty"
          value={difficulty}
          onChange={(v) => onDifficultyChange(v as Difficulty | 'all')}
          options={[{ value: 'all', label: 'All' }, ...DIFFICULTY_ORDER.map((d) => ({ value: d, label: d }))]}
        />
      }
      isEmpty={series.length === 0}
      emptyMessage="Not enough sessions yet to plot a trend."
    >
      <TimeSeriesLineChart
        data={series.map((p) => ({ date: p.date, value: p.score }))}
        color={PROCESS_SCORE_LINE_COLOR}
        label="Process Score"
        yDomain={[0, 100]}
        valueFormatter={(v) => v.toFixed(1)}
      />
    </ChartContainer>
  )
}
