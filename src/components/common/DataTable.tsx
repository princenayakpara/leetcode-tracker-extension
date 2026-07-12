import type { ReactNode } from 'react'
import { EmptyState } from './EmptyState'

export interface DataTableColumn<T> {
  key: string
  label: string
  sortable?: boolean
  align?: 'left' | 'right'
  render: (row: T) => ReactNode
}

export interface DataTableProps<T> {
  columns: DataTableColumn<T>[]
  rows: T[]
  getRowKey: (row: T) => string
  onRowClick?: (row: T) => void
  sortBy?: string
  sortDir?: 'asc' | 'desc'
  onSortChange?: (key: string) => void
  /** Row key to visually highlight (e.g. "Find my rank" on the leaderboard). Also sets
   *  `id="row-<key>"` on every row so callers can scrollIntoView without a new component. */
  highlightedRowKey?: string
  emptyMessage?: string
}

/** Generic sortable data table used by the Sessions tab (and reusable elsewhere). */
export function DataTable<T>({
  columns,
  rows,
  getRowKey,
  onRowClick,
  sortBy,
  sortDir,
  onSortChange,
  highlightedRowKey,
  emptyMessage = 'No sessions match these filters.',
}: DataTableProps<T>) {
  return (
    <div className="overflow-x-auto rounded-lg border border-border bg-surface">
      <table className="min-w-full divide-y divide-border text-sm">
        <thead className="bg-surface">
          <tr>
            {columns.map((col) => (
              <th
                key={col.key}
                scope="col"
                aria-sort={col.sortable ? (sortBy === col.key ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none') : undefined}
                className={`px-4 py-2.5 text-xs font-semibold uppercase tracking-wide text-text-secondary ${
                  col.align === 'right' ? 'text-right' : 'text-left'
                }`}
              >
                {col.sortable ? (
                  <button
                    type="button"
                    onClick={() => onSortChange?.(col.key)}
                    className="cursor-pointer select-none rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent hover:text-text-primary"
                  >
                    {col.label}
                    {sortBy === col.key && <span className="ml-1">{sortDir === 'asc' ? '↑' : '↓'}</span>}
                  </button>
                ) : (
                  col.label
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.length === 0 && (
            <tr>
              <td colSpan={columns.length} className="p-0">
                <EmptyState message={emptyMessage} />
              </td>
            </tr>
          )}
          {rows.map((row) => {
            const key = getRowKey(row)
            const isHighlighted = highlightedRowKey === key
            return (
              <tr
                key={key}
                id={`row-${key}`}
                tabIndex={onRowClick ? 0 : undefined}
                className={`${onRowClick ? 'cursor-pointer hover:bg-surface-hover focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent' : ''} ${
                  isHighlighted ? 'bg-difficulty-medium/10 outline outline-2 -outline-offset-2 outline-difficulty-medium' : ''
                }`}
                onClick={() => onRowClick?.(row)}
                onKeyDown={
                  onRowClick
                    ? (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          onRowClick(row)
                        }
                      }
                    : undefined
                }
              >
                {columns.map((col) => (
                  <td key={col.key} className={`px-4 py-2.5 text-text-primary ${col.align === 'right' ? 'text-right' : 'text-left'}`}>
                    {col.render(row)}
                  </td>
                ))}
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
