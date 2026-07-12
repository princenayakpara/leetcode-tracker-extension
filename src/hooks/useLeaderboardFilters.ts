import { useCallback, useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import type { LeaderboardPeriod } from '../api/mocked'

const VALID_PERIODS: LeaderboardPeriod[] = ['global', 'week']

/** URL-search-param-backed tab state for the leaderboard page — shareable/bookmarkable,
 *  same pattern as useProfileFilters. */
export function useLeaderboardFilters() {
  const [searchParams, setSearchParams] = useSearchParams()

  const period: LeaderboardPeriod = useMemo(() => {
    const periodParam = searchParams.get('period')
    return VALID_PERIODS.includes(periodParam as LeaderboardPeriod) ? (periodParam as LeaderboardPeriod) : 'global'
  }, [searchParams])

  const setPeriod = useCallback(
    (next: LeaderboardPeriod) => {
      setSearchParams((prev) => {
        const params = new URLSearchParams(prev)
        if (next === 'global') {
          params.delete('period')
        } else {
          params.set('period', next)
        }
        return params
      })
    },
    [setSearchParams],
  )

  return { period, setPeriod }
}
