import { StatCard } from '../../common/StatCard'
import { DIFFICULTY_ORDER } from '../../../utils/difficulty'
import { formatMs, formatPercent } from '../../../utils/format'
import type { Stats } from '../../../api/types'

/** All 4 cards use real Stats aggregate fields — no per-session mock data needed here. */
export function StatCardsRow({ stats }: { stats: Stats }) {
  const pasteRate = stats.totalSessions > 0 ? (stats.totalPasteEvents / stats.totalSessions) * 100 : 0
  const attemptsByDifficulty = DIFFICULTY_ORDER.map((d) => `${d[0]} ${stats.byDifficulty[d].avgAttempts.toFixed(1)}`).join(' · ')

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
      <StatCard label="Total Sessions" value={String(stats.totalSessions)} />
      <StatCard label="Avg Active Time / Problem" value={formatMs(stats.avgActiveMs)} />
      <StatCard label="Avg Attempts Before Accept" value={attemptsByDifficulty} sublabel="by difficulty" />
      <StatCard label="Paste Rate" value={formatPercent(pasteRate)} sublabel={`${stats.totalPasteEvents} sessions with a paste`} />
    </div>
  )
}
