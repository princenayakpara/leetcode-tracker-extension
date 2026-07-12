import { useQuery } from '@tanstack/react-query'
import { getLeaderboard, type LeaderboardPeriod } from '../../api/mocked'
import { queryKeys } from '../../utils/queryKeys'

/** Backed by the mocked getLeaderboard() — no backend endpoint exists yet. */
export function useLeaderboard(period: LeaderboardPeriod) {
  return useQuery({
    queryKey: queryKeys.leaderboard(period),
    queryFn: () => getLeaderboard(period),
    staleTime: 5 * 60_000,
  })
}
