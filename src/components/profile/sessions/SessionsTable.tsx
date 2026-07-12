import { useNavigate } from 'react-router-dom'
import { DataTable, type DataTableColumn } from '../../common/DataTable'
import { DIFFICULTY_BADGE_CLASSES } from '../../../utils/difficulty'
import { VERDICT_BADGE_CLASSES } from '../../../utils/verdict'
import { formatDate, formatMs, formatScore } from '../../../utils/format'
import type { EnrichedSession } from '../../../api/types'
import type { SortBy, SortDir } from '../../../hooks/useProfileFilters'

export interface SessionsTableProps {
  username: string
  rows: EnrichedSession[]
  scoreBySessionId: Map<string, number>
  sortBy: SortBy
  sortDir: SortDir
  onSortChange: (sortBy: SortBy, sortDir: SortDir) => void
}

export function SessionsTable({ username, rows, scoreBySessionId, sortBy, sortDir, onSortChange }: SessionsTableProps) {
  const navigate = useNavigate()

  const columns: DataTableColumn<EnrichedSession>[] = [
    { key: 'title', label: 'Problem', render: (r) => r.title },
    {
      key: 'difficulty',
      label: 'Difficulty',
      render: (r) =>
        r.difficulty ? (
          <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${DIFFICULTY_BADGE_CLASSES[r.difficulty]}`}>
            {r.difficulty}
          </span>
        ) : (
          '—'
        ),
    },
    { key: 'date', label: 'Date', sortable: true, render: (r) => formatDate(r.startedAt) },
    { key: 'activeMs', label: 'Active Time', sortable: true, render: (r) => formatMs(r.activeMs) },
    { key: 'runs', label: 'Runs', render: (r) => String(r.runs) },
    { key: 'attempts', label: 'Submits', sortable: true, render: (r) => String(r.submits) },
    { key: 'paste', label: 'Paste?', render: (r) => (r.pasteEvent.occurred ? `Yes (${r.pasteEvent.pastedLines}L)` : 'No') },
    {
      key: 'verdict',
      label: 'Verdict',
      render: (r) => (
        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${VERDICT_BADGE_CLASSES[r.verdict]}`}>{r.verdict}</span>
      ),
    },
    {
      key: 'score',
      label: 'Process Score',
      align: 'right',
      render: (r) => {
        const score = scoreBySessionId.get(r.sessionId)
        return score === undefined ? '—' : formatScore(score)
      },
    },
  ]

  return (
    <DataTable
      columns={columns}
      rows={rows}
      getRowKey={(r) => r.sessionId}
      onRowClick={(r) => navigate(`/stats/${username}/${r.problemSlug}`)}
      sortBy={sortBy}
      sortDir={sortDir}
      onSortChange={(key) => {
        const nextSortBy = (key === 'date' ? 'date' : key === 'activeMs' ? 'activeMs' : 'attempts') as SortBy
        const nextDir: SortDir = sortBy === nextSortBy && sortDir === 'desc' ? 'asc' : 'desc'
        onSortChange(nextSortBy, nextDir)
      }}
    />
  )
}
