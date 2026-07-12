import { useNavigate } from 'react-router-dom'
import { DataTable, type DataTableColumn } from '../common/DataTable'
import { Avatar } from '../common/Avatar'
import { formatPercent, formatScore } from '../../utils/format'
import type { LeaderboardRow } from '../../api/types'

export interface LeaderboardTableProps {
  rows: LeaderboardRow[]
  highlightedUsername?: string
}

export function LeaderboardTable({ rows, highlightedUsername }: LeaderboardTableProps) {
  const navigate = useNavigate()

  const columns: DataTableColumn<LeaderboardRow>[] = [
    { key: 'rank', label: 'Rank', render: (r) => `#${r.rank}` },
    {
      key: 'username',
      label: 'Username',
      render: (r) => (
        <div className="flex items-center gap-2">
          <Avatar username={r.username} size={24} />
          <span className="font-medium text-text-primary">{r.username}</span>
        </div>
      ),
    },
    { key: 'problemsThisWeek', label: 'Problems (this week)', align: 'right', render: (r) => String(r.problemsThisWeek) },
    { key: 'avgAttempts', label: 'Avg Attempts', align: 'right', render: (r) => r.avgAttempts.toFixed(1) },
    { key: 'pasteRate', label: 'Paste Rate', align: 'right', render: (r) => formatPercent(r.pasteRate) },
    { key: 'score', label: 'Process Score', align: 'right', render: (r) => formatScore(r.score) },
  ]

  return (
    <DataTable
      columns={columns}
      rows={rows}
      getRowKey={(r) => r.username}
      onRowClick={(r) => navigate(`/${r.username}`)}
      highlightedRowKey={highlightedUsername}
      emptyMessage="No ranked users yet."
    />
  )
}
