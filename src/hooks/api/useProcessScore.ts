import { useQuery } from '@tanstack/react-query'
import { getProcessScore } from '../../api/mocked'
import { queryKeys } from '../../utils/queryKeys'

/**
 * Backed by the mocked getProcessScore() — for contexts without an already-loaded
 * session list (leaderboard, future /compare page). The Profile page itself uses
 * useProcessScoreSeries instead, to stay byte-identical with its own Sessions table.
 */
export function useProcessScore(username: string) {
  return useQuery({
    queryKey: queryKeys.processScore(username),
    queryFn: () => getProcessScore(username),
    enabled: !!username,
  })
}
