import { useMemo } from 'react'
import { ChartContainer } from '../charts/ChartContainer'
import { TimeSeriesLineChart } from '../charts/TimeSeriesLineChart'
import { GroupedBarChart } from '../charts/GroupedBarChart'
import { PROCESS_SCORE_LINE_COLOR, DIFFICULTY_CHART_COLORS } from '../charts/chartTheme'
import { ChartLegend } from '../charts/ChartLegend'
import type { Event } from '../../api/types'

const timeOfDay = (ts: string) => new Date(ts).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })

/** Derived entirely from this session's edit_snapshot events — line count over time
 *  (code growth) plus per-snapshot added/removed churn. Both reuse the generic chart
 *  primitives from the profile page rather than introducing session-detail-specific ones. */
export function CodeEvolutionSection({ events }: { events: Event[] }) {
  const snapshots = useMemo(
    () => events.filter((e): e is Extract<Event, { type: 'edit_snapshot' }> => e.type === 'edit_snapshot'),
    [events],
  )

  const lineCountSeries = snapshots.map((e) => ({ date: e.ts, value: e.payload.lineCount }))
  const churnData = snapshots.map((e, i) => ({
    snapshot: `#${i + 1}`,
    added: e.payload.linesAdded,
    removed: e.payload.linesRemoved,
  }))

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <ChartContainer
        title="Code Length Over Time"
        subtitle="Line count at each edit snapshot"
        isEmpty={snapshots.length === 0}
        emptyMessage="No edit snapshots recorded for this session."
      >
        <TimeSeriesLineChart
          data={lineCountSeries}
          color={PROCESS_SCORE_LINE_COLOR}
          label="Lines"
          valueFormatter={(v) => `${v.toFixed(0)}`}
          dateFormatter={timeOfDay}
        />
      </ChartContainer>
      <ChartContainer
        title="Edit Churn"
        subtitle="Lines added/removed per snapshot"
        legend={
          <ChartLegend
            items={[
              { label: 'Added', color: DIFFICULTY_CHART_COLORS.Easy },
              { label: 'Removed', color: DIFFICULTY_CHART_COLORS.Hard },
            ]}
          />
        }
        isEmpty={snapshots.length === 0}
        emptyMessage="No edit snapshots recorded for this session."
      >
        <GroupedBarChart
          data={churnData}
          xKey="snapshot"
          bars={[
            { key: 'added', label: 'Added', color: DIFFICULTY_CHART_COLORS.Easy },
            { key: 'removed', label: 'Removed', color: DIFFICULTY_CHART_COLORS.Hard },
          ]}
        />
      </ChartContainer>
    </div>
  )
}
