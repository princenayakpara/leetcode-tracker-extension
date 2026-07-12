import { useQuery } from '@tanstack/react-query'
import { getSessionDetail } from '../../api/sessions'
import { queryKeys } from '../../utils/queryKeys'

export function useSessionDetail(sessionId: string) {
  return useQuery({
    queryKey: queryKeys.sessionDetail(sessionId),
    queryFn: () => getSessionDetail(sessionId),
    enabled: !!sessionId,
  })
}
