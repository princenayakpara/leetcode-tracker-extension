import { useMemo } from 'react'
import { ChartContainer } from '../../charts/ChartContainer'
import { StackedBarChart } from '../../charts/StackedBarChart'
import { ChartLegend } from '../../charts/ChartLegend'
import { ERROR_TYPE_CHART_COLORS } from '../../charts/chartTheme'
import { DIFFICULTY_ORDER } from '../../../utils/difficulty'
import { ERROR_TYPE_OPTIONS } from '../../../utils/verdict'
import type { EnrichedSession } from '../../../api/types'

/** Mock-derived (errorType/attemptsToRecover only exist via SessionMockExtras). Shows,
 *  per difficulty, the average attempts-to-recover conditioned on encountering each
 *  error type (0 for sessions that never recovered from that error). */
export function ErrorRecoverySection({ sessions }: { sessions: EnrichedSession[] }) {
  const data = useMemo(
    () =>
      DIFFICULTY_ORDER.map((difficulty) => {
        const row: Record<string, string | number> = { difficulty }
        for (const errorType of ERROR_TYPE_OPTIONS) {
          const group = sessions.filter((s) => s.difficulty === difficulty && s.errorType === errorType)
          row[errorType] = group.length > 0 ? average(group.map((s) => s.attemptsToRecover)) : 0
        }
        return row
      }),
    [sessions],
  )

  const bars = ERROR_TYPE_OPTIONS.map((errorType) => ({
    key: errorType,
    label: errorType,
    color: ERROR_TYPE_CHART_COLORS[errorType],
  }))

  return (
    <ChartContainer
      title="Error Recovery by Difficulty"
      subtitle="Avg attempts to recover after each error type — mocked"
      legend={<ChartLegend items={bars.map((b) => ({ label: b.label, color: b.color }))} />}
      isEmpty={sessions.length === 0}
    >
      <StackedBarChart data={data} xKey="difficulty" bars={bars} valueFormatter={(v) => v.toFixed(1)} />
    </ChartContainer>
  )
}

function average(nums: number[]): number {
  if (nums.length === 0) return 0
  return nums.reduce((a, b) => a + b, 0) / nums.length
}
