import { useQuery } from '@tanstack/react-query'
import { getLeaderboard } from '../../api/mocked'
import { queryKeys } from '../../utils/queryKeys'

/** Backed by the mocked getLeaderboard() — no backend endpoint exists yet. */
export function useLeaderboard() {
  return useQuery({
    queryKey: queryKeys.leaderboard(),
    queryFn: () => getLeaderboard(),
    staleTime: 5 * 60_000,
  })
}
