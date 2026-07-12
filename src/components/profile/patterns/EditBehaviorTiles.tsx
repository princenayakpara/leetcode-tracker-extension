import { StatCard } from '../../common/StatCard'
import { formatMs } from '../../../utils/format'
import type { EnrichedSession } from '../../../api/types'

/** Mock-derived (editSnapshotCount/avgIdleGapMs only exist via SessionMockExtras). */
export function EditBehaviorTiles({ sessions }: { sessions: EnrichedSession[] }) {
  const avgSnapshots = average(sessions.map((s) => s.editSnapshotCount))
  const avgIdleGap = average(sessions.map((s) => s.avgIdleGapMs))

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <StatCard label="Avg Edit Snapshots / Session" value={avgSnapshots.toFixed(1)} sublabel="Mocked" />
      <StatCard label="Avg Idle Gap" value={formatMs(avgIdleGap)} sublabel="Mocked — time between edits" />
    </div>
  )
}

function average(nums: number[]): number {
  if (nums.length === 0) return 0
  return nums.reduce((a, b) => a + b, 0) / nums.length
}
