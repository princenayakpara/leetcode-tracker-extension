export interface PaginationProps {
  page: number
  pages: number
  onPageChange: (page: number) => void
}

export function Pagination({ page, pages, onPageChange }: PaginationProps) {
  if (pages <= 1) return null

  return (
    <div className="flex items-center justify-between border-t border-border bg-surface px-4 py-3 text-sm">
      <button
        type="button"
        disabled={page <= 1}
        onClick={() => onPageChange(page - 1)}
        className="rounded-md border border-border px-3 py-1.5 text-text-primary disabled:cursor-not-allowed disabled:opacity-40 hover:enabled:bg-surface-hover"
      >
        Previous
      </button>
      <span className="text-text-secondary">
        Page {page} of {pages}
      </span>
      <button
        type="button"
        disabled={page >= pages}
        onClick={() => onPageChange(page + 1)}
        className="rounded-md border border-border px-3 py-1.5 text-text-primary disabled:cursor-not-allowed disabled:opacity-40 hover:enabled:bg-surface-hover"
      >
        Next
      </button>
    </div>
  )
}
