import { useQuery } from '@tanstack/react-query'
import { getUserSessions } from '../../api/sessions'
import { enrichSessions } from '../../api/mock/mockGenerator'
import { queryKeys } from '../../utils/queryKeys'
import type { WithSource, EnrichedSession } from '../../api/types'

/**
 * Fetches the full session list for a user (real-with-fallback) and always applies
 * the mock enrichment pass (verdict/runs/submits/paste/etc — see SessionMockExtras),
 * since those fields never exist on the real Session document either way.
 */
export function useUserSessions(username: string) {
  return useQuery({
    queryKey: queryKeys.userSessions(username),
    queryFn: () => getUserSessions(username),
    select: (res): WithSource<EnrichedSession[]> => ({
      ...res,
      data: enrichSessions(res.data, username),
    }),
    enabled: !!username,
    staleTime: 5 * 60_000,
  })
}
