// Centralized TanStack Query key factory. Filters/pagination deliberately do NOT
// appear in any key here — the real /sessions endpoint has no server-side filter
// params (and `verdict` doesn't exist server-side at all), so the full session list
// is fetched once per user and filtered/sorted/paginated client-side over the cached
// array (see hooks/useFilteredSessions.ts).

import type { LeaderboardPeriod } from '../api/mocked'

export const queryKeys = {
  userStats: (username: string) => ['users', username, 'stats'] as const,
  userSessions: (username: string) => ['users', username, 'sessions'] as const,
  sessionDetail: (sessionId: string) => ['sessions', sessionId] as const,
  leaderboard: (period: LeaderboardPeriod) => ['leaderboard', period] as const,
  processScore: (username: string) => ['processScore', username] as const,
}
