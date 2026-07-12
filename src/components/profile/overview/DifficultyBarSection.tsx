import { ChartContainer } from '../../charts/ChartContainer'
import { GroupedBarChart } from '../../charts/GroupedBarChart'
import { DIFFICULTY_CHART_COLORS, SEQUENTIAL_BLUE } from '../../charts/chartTheme'
import { DIFFICULTY_ORDER } from '../../../utils/difficulty'
import { formatMs, formatPercent } from '../../../utils/format'
import type { EnrichedSession, Stats } from '../../../api/types'

export interface DifficultyBarSectionProps {
  stats: Stats
  sessions: EnrichedSession[]
}

/**
 * Attempt count and avg active time come from the real Stats.byDifficulty aggregate;
 * acceptance rate is derived from mock-enriched sessions (verdict doesn't exist on the
 * real Session document). Rendered as 3 small multiples — NOT one grouped bar with 3
 * differently-scaled series (count / ms / %) — to avoid a misleading dual/triple-axis
 * chart. See dataviz skill anti-patterns: "different scale -> small multiples."
 */
export function DifficultyBarSection({ stats, sessions }: DifficultyBarSectionProps) {
  const attemptData = DIFFICULTY_ORDER.map((d) => ({ difficulty: d, value: stats.byDifficulty[d].avgAttempts }))
  const activeTimeData = DIFFICULTY_ORDER.map((d) => ({ difficulty: d, value: stats.byDifficulty[d].avgActiveMs }))

  const acceptanceData = DIFFICULTY_ORDER.map((d) => {
    const group = sessions.filter((s) => s.difficulty === d)
    const rate = group.length > 0 ? (group.filter((s) => s.verdict === 'Accepted').length / group.length) * 100 : 0
    return { difficulty: d, value: rate }
  })

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <ChartContainer title="Avg Attempts by Difficulty" height={220}>
        <GroupedBarChart
          data={attemptData}
          xKey="difficulty"
          bars={[{ key: 'value', label: 'Avg attempts', color: SEQUENTIAL_BLUE.step450 }]}
          colorByX={DIFFICULTY_CHART_COLORS}
          valueFormatter={(v) => v.toFixed(1)}
        />
      </ChartContainer>
      <ChartContainer title="Avg Active Time by Difficulty" height={220}>
        <GroupedBarChart
          data={activeTimeData}
          xKey="difficulty"
          bars={[{ key: 'value', label: 'Avg active time', color: SEQUENTIAL_BLUE.step450 }]}
          colorByX={DIFFICULTY_CHART_COLORS}
          valueFormatter={formatMs}
        />
      </ChartContainer>
      <ChartContainer
        title="Acceptance Rate by Difficulty"
        subtitle="Derived from mocked verdict data — not yet in the real API"
        height={220}
      >
        <GroupedBarChart
          data={acceptanceData}
          xKey="difficulty"
          bars={[{ key: 'value', label: 'Acceptance rate', color: SEQUENTIAL_BLUE.step450 }]}
          colorByX={DIFFICULTY_CHART_COLORS}
          valueFormatter={formatPercent}
        />
      </ChartContainer>
    </div>
  )
}
