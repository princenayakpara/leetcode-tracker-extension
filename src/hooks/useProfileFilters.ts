import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import type { Difficulty, Verdict } from '../api/types'

export type ProfileTab = 'overview' | 'sessions' | 'patterns'
export type SortBy = 'date' | 'activeMs' | 'attempts'
export type SortDir = 'asc' | 'desc'

const VALID_TABS: ProfileTab[] = ['overview', 'sessions', 'patterns']
const VALID_DIFFICULTIES: Difficulty[] = ['Easy', 'Medium', 'Hard']
const VALID_VERDICTS: Verdict[] = ['Accepted', 'Wrong Answer', 'TLE', 'RE', 'CE']

export interface ProfileFilters {
  tab: ProfileTab
  difficulty: Difficulty | 'all'
  verdict: Verdict | 'all'
  dateFrom: string | null
  dateTo: string | null
  page: number
  sortBy: SortBy
  sortDir: SortDir
}

/**
 * URL-search-param-backed filter/tab state for the profile page. Shareable/bookmarkable
 * and back-button-safe. `difficulty` is shared across the Overview trend chart and the
 * Sessions tab filter (per the spec); the rest are Sessions-tab-only.
 */
export function useProfileFilters() {
  const [searchParams, setSearchParams] = useSearchParams()

  const filters: ProfileFilters = useMemo(() => {
    const tabParam = searchParams.get('tab')
    const difficultyParam = searchParams.get('difficulty')
    const verdictParam = searchParams.get('verdict')
    const pageParam = Number(searchParams.get('page'))
    const sortByParam = searchParams.get('sortBy')
    const sortDirParam = searchParams.get('sortDir')

    return {
      tab: VALID_TABS.includes(tabParam as ProfileTab) ? (tabParam as ProfileTab) : 'overview',
      difficulty: VALID_DIFFICULTIES.includes(difficultyParam as Difficulty) ? (difficultyParam as Difficulty) : 'all',
      verdict: VALID_VERDICTS.includes(verdictParam as Verdict) ? (verdictParam as Verdict) : 'all',
      dateFrom: searchParams.get('from'),
      dateTo: searchParams.get('to'),
      page: Number.isInteger(pageParam) && pageParam > 0 ? pageParam : 1,
      sortBy: sortByParam === 'activeMs' || sortByParam === 'attempts' ? sortByParam : 'date',
      sortDir: sortDirParam === 'asc' ? 'asc' : 'desc',
    }
  }, [searchParams])

  const update = useCallback(
    (patch: Record<string, string | number | null>) => {
      setSearchParams((prev) => {
        const next = new URLSearchParams(prev)
        for (const [key, value] of Object.entries(patch)) {
          if (value === null || value === 'all' || value === '') {
            next.delete(key)
          } else {
            next.set(key, String(value))
          }
        }
        return next
      })
    },
    [setSearchParams],
  )

  const setTab = useCallback((tab: ProfileTab) => update({ tab: tab === 'overview' ? null : tab }), [update])
  const setDifficulty = useCallback((difficulty: Difficulty | 'all') => update({ difficulty, page: null }), [update])
  const setVerdict = useCallback((verdict: Verdict | 'all') => update({ verdict, page: null }), [update])
  const setDateRange = useCallback(
    (from: string | null, to: string | null) => update({ from, to, page: null }),
    [update],
  )
  const setPage = useCallback((page: number) => update({ page: page === 1 ? null : page }), [update])
  const setSort = useCallback(
    (sortBy: SortBy, sortDir: SortDir) => update({ sortBy: sortBy === 'date' ? null : sortBy, sortDir: sortDir === 'desc' ? null : sortDir }),
    [update],
  )

  return { filters, setTab, setDifficulty, setVerdict, setDateRange, setPage, setSort }
}
