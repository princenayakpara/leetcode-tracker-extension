import { useQuery } from '@tanstack/react-query'
import { getUserStats } from '../../api/users'
import { queryKeys } from '../../utils/queryKeys'

export function useUserStats(username: string) {
  return useQuery({
    queryKey: queryKeys.userStats(username),
    queryFn: () => getUserStats(username),
    enabled: !!username,
  })
}
