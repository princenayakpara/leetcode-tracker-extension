import { useMemo } from 'react'
import { ChartContainer } from '../../charts/ChartContainer'
import { DistributionPieChart } from '../../charts/DistributionPieChart'
import { GroupedBarChart } from '../../charts/GroupedBarChart'
import { ChartLegend } from '../../charts/ChartLegend'
import { PASTE_BUCKET_COLORS, PASTE_STATUS_COLORS } from '../../charts/chartTheme'
import type { EnrichedSession } from '../../../api/types'

const BUCKETS = ['<10 lines', '10-50 lines', '>50 lines'] as const

function bucketFor(lines: number): (typeof BUCKETS)[number] {
  if (lines < 10) return BUCKETS[0]
  if (lines <= 50) return BUCKETS[1]
  return BUCKETS[2]
}

/** All fields here are mock-derived (SessionMockExtras.pasteEvent) — the real Session
 *  document has no paste data, only the aggregate Stats.totalPasteEvents count. */
export function PasteAnalysisSection({ sessions }: { sessions: EnrichedSession[] }) {
  const withPaste = sessions.filter((s) => s.pasteEvent.occurred)
  const withoutCount = sessions.length - withPaste.length

  const pieData = [
    { name: 'No Paste', value: withoutCount, color: PASTE_STATUS_COLORS.noPaste },
    { name: 'Paste', value: withPaste.length, color: PASTE_STATUS_COLORS.paste },
  ]

  const bucketData = useMemo(() => {
    const counts = new Map(BUCKETS.map((b) => [b, 0]))
    for (const s of withPaste) {
      const bucket = bucketFor(s.pasteEvent.pastedLines)
      counts.set(bucket, (counts.get(bucket) ?? 0) + 1)
    }
    return BUCKETS.map((bucket) => ({ bucket, count: counts.get(bucket) ?? 0 }))
  }, [withPaste])

  const bucketColorByX = Object.fromEntries(BUCKETS.map((b, i) => [b, PASTE_BUCKET_COLORS[i]]))

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
      <ChartContainer
        title="Sessions With vs Without Paste"
        subtitle="Mocked — derived from per-session paste events"
        legend={<ChartLegend items={pieData.map((d) => ({ label: d.name, color: d.color }))} />}
        isEmpty={sessions.length === 0}
      >
        <DistributionPieChart data={pieData} />
      </ChartContainer>
      <ChartContainer
        title="Paste Size Distribution"
        subtitle="Among sessions with a paste event"
        isEmpty={withPaste.length === 0}
        emptyMessage="No paste events recorded."
      >
        <GroupedBarChart
          data={bucketData}
          xKey="bucket"
          bars={[{ key: 'count', label: 'Sessions', color: PASTE_BUCKET_COLORS[1] }]}
          colorByX={bucketColorByX}
        />
      </ChartContainer>
    </div>
  )
}
