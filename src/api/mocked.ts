// MOCKED — no backend endpoint exists for either of these functions. leetcode-tracker-backend
// has no leaderboard or process-score route. Both are backed by a local mock generator with
// the SAME return shape a real endpoint would have, so swapping in a real backend later is a
// one-file edit (replace the body of these two functions with an apiFetch call) rather than a
// refactor of any caller.
//
// The Process Score NUMBER itself is never independently random, though — both functions
// route through the one shared formula in utils/processScore.ts, computed over mock-enriched
// session data, so a leaderboard score is consistent with what that user's own profile page
// would show.

import { enrichSessions, mockSessionsList, mockUsernames } from './mock/mockGenerator'
import { computeProcessScore, sessionToProcessScoreInput, computeProcessScoreTimeSeries } from '../utils/processScore'
import type { LeaderboardRow, ProcessScoreApiResult } from './types'

export type LeaderboardPeriod = 'global' | 'week'

const WEEK_MS = 7 * 24 * 60 * 60 * 1000

/**
 * MOCKED. Top 100 (well below that in practice — mockUsernames caps the pool).
 * 'global' ranks by all-time Process Score; 'week' ranks by Process Score computed
 * ONLY over the last 7 days of sessions (users with zero sessions this week are
 * excluded from that ranking entirely — nothing to score). Avg Attempts and Paste
 * Rate reflect whichever session set was actually scored; Problems (this week) is
 * always the last-7-days count regardless of which tab is active, per spec.
 */
export async function getLeaderboard(period: LeaderboardPeriod = 'global'): Promise<LeaderboardRow[]> {
  const usernames = mockUsernames(60)
  const oneWeekAgo = Date.now() - WEEK_MS

  const rows = usernames
    .map((username) => {
      const sessions = enrichSessions(mockSessionsList(username), username)
      const thisWeekSessions = sessions.filter((s) => new Date(s.startedAt).getTime() >= oneWeekAgo)
      const scoringSessions = period === 'week' ? thisWeekSessions : sessions

      if (scoringSessions.length === 0) return null

      const inputs = scoringSessions.map(sessionToProcessScoreInput)
      const { score } = computeProcessScore(inputs)

      return {
        username,
        problemsThisWeek: thisWeekSessions.length,
        avgAttempts: average(scoringSessions.map((s) => s.submits)),
        pasteRate: (scoringSessions.filter((s) => s.pasteEvent.occurred).length / scoringSessions.length) * 100,
        score,
      }
    })
    .filter((row) => row !== null)

  return rows
    .sort((a, b) => b.score - a.score)
    .slice(0, 100)
    .map((row, i) => ({ rank: i + 1, ...row }))
}

/**
 * MOCKED convenience function for contexts that don't already have a session list loaded
 * (leaderboard rows, future /compare page). The Profile page itself does NOT call this —
 * it uses hooks/useProcessScoreSeries (a local derivation over already-fetched sessions)
 * so the header badge stays byte-identical to the Sessions table without an extra
 * network/mock-generation round trip.
 */
export async function getProcessScore(username: string): Promise<ProcessScoreApiResult> {
  const sessions = enrichSessions(mockSessionsList(username), username)
  const inputs = sessions.map(sessionToProcessScoreInput)
  const { score, breakdown } = computeProcessScore(inputs)
  const series = computeProcessScoreTimeSeries(inputs)

  return {
    username,
    current: score,
    breakdown,
    trend: series.map((point) => ({ date: point.date, score: point.score })),
  }
}

function average(nums: number[]): number {
  if (nums.length === 0) return 0
  return nums.reduce((a, b) => a + b, 0) / nums.length
}
