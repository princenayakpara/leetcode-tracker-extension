import { useMemo } from 'react'
import type { Difficulty, EnrichedSession, Verdict } from '../api/types'
import type { SortBy, SortDir } from './useProfileFilters'

export interface UseFilteredSessionsArgs {
  sessions: EnrichedSession[]
  difficulty: Difficulty | 'all'
  verdict: Verdict | 'all'
  dateFrom: string | null
  dateTo: string | null
  sortBy: SortBy
  sortDir: SortDir
  page: number
  limit: number
}

export interface UseFilteredSessionsResult {
  pageItems: EnrichedSession[]
  total: number
  pages: number
}

/** Pure client-side filter/sort/paginate over an already-fetched+enriched session list. */
export function useFilteredSessions({
  sessions,
  difficulty,
  verdict,
  dateFrom,
  dateTo,
  sortBy,
  sortDir,
  page,
  limit,
}: UseFilteredSessionsArgs): UseFilteredSessionsResult {
  return useMemo(() => {
    let filtered = sessions

    if (difficulty !== 'all') {
      filtered = filtered.filter((s) => s.difficulty === difficulty)
    }
    if (verdict !== 'all') {
      filtered = filtered.filter((s) => s.verdict === verdict)
    }
    if (dateFrom) {
      const from = new Date(dateFrom).getTime()
      filtered = filtered.filter((s) => new Date(s.startedAt).getTime() >= from)
    }
    if (dateTo) {
      const to = new Date(dateTo).getTime()
      filtered = filtered.filter((s) => new Date(s.startedAt).getTime() <= to)
    }

    const sorted = [...filtered].sort((a, b) => {
      let diff = 0
      if (sortBy === 'date') diff = new Date(a.startedAt).getTime() - new Date(b.startedAt).getTime()
      else if (sortBy === 'activeMs') diff = a.activeMs - b.activeMs
      else diff = a.submits - b.submits
      return sortDir === 'asc' ? diff : -diff
    })

    const total = sorted.length
    const pages = Math.max(1, Math.ceil(total / limit))
    const clampedPage = Math.min(page, pages)
    const start = (clampedPage - 1) * limit
    const pageItems = sorted.slice(start, start + limit)

    return { pageItems, total, pages }
  }, [sessions, difficulty, verdict, dateFrom, dateTo, sortBy, sortDir, page, limit])
}
