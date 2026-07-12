import { useQuery } from '@tanstack/react-query'
import { getSessionDetail } from '../../api/sessions'
import { queryKeys } from '../../utils/queryKeys'

/** `username` is optional context passed through to the mock fallback only (see
 *  getSessionDetail) — the result is deterministic from sessionId alone either way,
 *  so it's not part of the cache key. */
export function useSessionDetail(sessionId: string, username?: string) {
  return useQuery({
    queryKey: queryKeys.sessionDetail(sessionId),
    queryFn: () => getSessionDetail(sessionId, username),
    enabled: !!sessionId,
  })
}
