import { useState, type FormEvent } from 'react'

export interface LeaderboardSearchProps {
  onFind: (username: string) => boolean
}

/** "Find my rank" — looks up a username in the already-loaded top-100 rows and
 *  scrolls/highlights the match client-side, no navigation or refetch involved. */
export function LeaderboardSearch({ onFind }: LeaderboardSearchProps) {
  const [value, setValue] = useState('')
  const [notFound, setNotFound] = useState(false)

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const trimmed = value.trim()
    if (!trimmed) return
    setNotFound(!onFind(trimmed))
  }

  return (
    <form onSubmit={handleSubmit} className="flex items-center gap-2">
      <label htmlFor="leaderboard-search" className="sr-only">
        Find my rank by username
      </label>
      <input
        id="leaderboard-search"
        type="text"
        placeholder="Find my rank…"
        value={value}
        onChange={(e) => {
          setValue(e.target.value)
          setNotFound(false)
        }}
        aria-describedby={notFound ? 'leaderboard-search-status' : undefined}
        className="w-56 rounded-md border border-border bg-surface px-3 py-1.5 text-sm text-text-primary"
      />
      <button
        type="submit"
        className="rounded-md bg-accent px-3 py-1.5 text-sm font-semibold text-bg hover:bg-accent-hover"
      >
        Find
      </button>
      <span id="leaderboard-search-status" role="status" aria-live="polite" className="text-xs text-difficulty-hard">
        {notFound && 'Not in the top 100 for this tab.'}
      </span>
    </form>
  )
}
