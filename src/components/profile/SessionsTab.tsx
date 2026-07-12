import { useMemo } from 'react'
import { SessionsFilters } from './sessions/SessionsFilters'
import { SessionsTable } from './sessions/SessionsTable'
import { Pagination } from '../common/Pagination'
import { useFilteredSessions } from '../../hooks/useFilteredSessions'
import { useProcessScoreSeries } from '../../hooks/useProcessScoreSeries'
import type { Difficulty, EnrichedSession, Verdict } from '../../api/types'
import type { SortBy, SortDir } from '../../hooks/useProfileFilters'

const PAGE_SIZE = 20

export interface SessionsTabProps {
  username: string
  sessions: EnrichedSession[]
  difficulty: Difficulty | 'all'
  verdict: Verdict | 'all'
  dateFrom: string | null
  dateTo: string | null
  page: number
  sortBy: SortBy
  sortDir: SortDir
  onDifficultyChange: (difficulty: Difficulty | 'all') => void
  onVerdictChange: (verdict: Verdict | 'all') => void
  onDateRangeChange: (from: string | null, to: string | null) => void
  onPageChange: (page: number) => void
  onSortChange: (sortBy: SortBy, sortDir: SortDir) => void
}

export function SessionsTab({
  username,
  sessions,
  difficulty,
  verdict,
  dateFrom,
  dateTo,
  page,
  sortBy,
  sortDir,
  onDifficultyChange,
  onVerdictChange,
  onDateRangeChange,
  onPageChange,
  onSortChange,
}: SessionsTabProps) {
  // Computed over the FULL session list (not the filtered/paged subset) so a row's
  // Process Score matches the same trailing-window definition as the Overview trend
  // chart, regardless of which filters are currently applied to the table.
  const { series } = useProcessScoreSeries(sessions)
  const scoreBySessionId = useMemo(() => new Map(series.map((p) => [p.sessionId, p.score])), [series])

  const { pageItems, pages } = useFilteredSessions({
    sessions,
    difficulty,
    verdict,
    dateFrom,
    dateTo,
    sortBy,
    sortDir,
    page,
    limit: PAGE_SIZE,
  })

  return (
    <div className="space-y-4 py-6">
      <SessionsFilters
        difficulty={difficulty}
        verdict={verdict}
        dateFrom={dateFrom}
        dateTo={dateTo}
        onDifficultyChange={onDifficultyChange}
        onVerdictChange={onVerdictChange}
        onDateRangeChange={onDateRangeChange}
      />
      <SessionsTable
        username={username}
        rows={pageItems}
        scoreBySessionId={scoreBySessionId}
        sortBy={sortBy}
        sortDir={sortDir}
        onSortChange={onSortChange}
      />
      <Pagination page={page} pages={pages} onPageChange={onPageChange} />
    </div>
  )
}
