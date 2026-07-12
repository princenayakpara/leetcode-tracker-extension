// The ONE place the Process Score formula is implemented. Every consumer — the profile
// header badge, the Sessions table's per-row column, the Overview trend chart, and the
// mocked getLeaderboard()/getProcessScore() — calls into this file exclusively, so the
// score is always computed identically regardless of whether the underlying session data
// came from the real backend or the mock generator.
//
// Process Score = (AcceptanceRate x 40) + (ConsistencyScore x 30)
//               + (IndependenceScore x 20) + (EfficiencyScore x 10)

import type { Difficulty, EnrichedSession, Verdict } from '../api/types'

export const PROCESS_SCORE_WEIGHTS = {
  acceptance: 40,
  consistency: 30,
  independence: 20,
  efficiency: 10,
} as const

/** Trailing-window size for the time-series variant (see computeProcessScoreTimeSeries). */
export const DEFAULT_WINDOW_SIZE = 10

/** Runs-before-submit value at/above which EfficiencyScore bottoms out at 0. */
const EFFICIENCY_RUNS_CEILING = 10

export interface ProcessScoreSessionInput {
  sessionId: string
  date: string
  difficulty: Difficulty | null
  verdict: Verdict
  /** Submission attempts in the session (variance across sessions drives ConsistencyScore). */
  attempts: number
  /** Run-button clicks before the final submit (mean drives EfficiencyScore). */
  runsBeforeSubmit: number
  pasteOccurred: boolean
  /** 0-1, fraction of final code that was pasted (not currently weighted, kept for future use). */
  pasteRatio: number
}

export interface ProcessScoreBreakdown {
  acceptanceRate: number
  consistencyScore: number
  independenceScore: number
  efficiencyScore: number
}

export interface ProcessScoreResult {
  score: number
  breakdown: ProcessScoreBreakdown
  /** Session count the score was computed over — lets the UI show "insufficient data" for small windows. */
  sampleSize: number
}

const EMPTY_BREAKDOWN: ProcessScoreBreakdown = {
  acceptanceRate: 0,
  consistencyScore: 0,
  independenceScore: 0,
  efficiencyScore: 0,
}

function average(nums: number[]): number {
  if (nums.length === 0) return 0
  return nums.reduce((a, b) => a + b, 0) / nums.length
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

/** % of sessions with verdict === 'Accepted', 0-100. */
export function computeAcceptanceRate(sessions: ProcessScoreSessionInput[]): number {
  if (sessions.length === 0) return 0
  const accepted = sessions.filter((s) => s.verdict === 'Accepted').length
  return (accepted / sessions.length) * 100
}

/**
 * Inverse of variance in attempts across sessions, normalized 0-100. Uses coefficient
 * of variation (stdDev/mean) rather than raw variance so the score is scale-independent
 * (works the same whether typical attempt counts are ~1 or ~5): CV=0 (all sessions took
 * the same number of attempts) -> 100, CV>=1 (stdDev at or above the mean) -> 0.
 */
export function computeConsistencyScore(sessions: ProcessScoreSessionInput[]): number {
  if (sessions.length === 0) return 0
  const attempts = sessions.map((s) => s.attempts)
  const mean = average(attempts)
  if (mean === 0) return 100
  const variance = average(attempts.map((a) => (a - mean) ** 2))
  const cv = Math.sqrt(variance) / mean
  return clamp(100 * (1 - cv), 0, 100)
}

/** Inverse of paste rate (fraction of sessions where a paste occurred), normalized 0-100. */
export function computeIndependenceScore(sessions: ProcessScoreSessionInput[]): number {
  if (sessions.length === 0) return 0
  const pasteRate = sessions.filter((s) => s.pasteOccurred).length / sessions.length
  return clamp((1 - pasteRate) * 100, 0, 100)
}

/**
 * Inverse of average runs-before-submit, normalized 0-100. 1 run average -> 100,
 * EFFICIENCY_RUNS_CEILING (10) or more -> 0, linear in between.
 */
export function computeEfficiencyScore(sessions: ProcessScoreSessionInput[]): number {
  if (sessions.length === 0) return 0
  const avgRuns = average(sessions.map((s) => s.runsBeforeSubmit))
  const score = 100 - ((avgRuns - 1) / (EFFICIENCY_RUNS_CEILING - 1)) * 100
  return clamp(score, 0, 100)
}

/** Weighted-sum Process Score over a given set of sessions. */
export function computeProcessScore(sessions: ProcessScoreSessionInput[]): ProcessScoreResult {
  if (sessions.length === 0) {
    return { score: 0, breakdown: EMPTY_BREAKDOWN, sampleSize: 0 }
  }

  const breakdown: ProcessScoreBreakdown = {
    acceptanceRate: computeAcceptanceRate(sessions),
    consistencyScore: computeConsistencyScore(sessions),
    independenceScore: computeIndependenceScore(sessions),
    efficiencyScore: computeEfficiencyScore(sessions),
  }

  const score =
    (breakdown.acceptanceRate * PROCESS_SCORE_WEIGHTS.acceptance +
      breakdown.consistencyScore * PROCESS_SCORE_WEIGHTS.consistency +
      breakdown.independenceScore * PROCESS_SCORE_WEIGHTS.independence +
      breakdown.efficiencyScore * PROCESS_SCORE_WEIGHTS.efficiency) /
    100

  return { score, breakdown, sampleSize: sessions.length }
}

/** Adapter from the app's EnrichedSession shape to this file's generic input contract —
 *  used by every consumer (hooks/useProcessScoreSeries, api/mocked.ts) so there's exactly
 *  one place mapping session fields onto the formula's inputs. */
export function sessionToProcessScoreInput(session: EnrichedSession): ProcessScoreSessionInput {
  return {
    sessionId: session.sessionId,
    date: session.startedAt,
    difficulty: session.difficulty,
    verdict: session.verdict,
    attempts: session.submits,
    runsBeforeSubmit: session.runs,
    pasteOccurred: session.pasteEvent.occurred,
    pasteRatio: session.pasteEvent.pctOfCode,
  }
}

export interface ProcessScoreTimeSeriesPoint extends ProcessScoreResult {
  sessionId: string
  date: string
}

/**
 * Trailing-window Process Score per session date, sorted ascending. Powers BOTH the
 * Sessions table's per-row Process Score column and the Overview line chart — callers
 * just pre-filter the input array by difficulty before calling this.
 */
export function computeProcessScoreTimeSeries(
  sessions: ProcessScoreSessionInput[],
  opts: { windowSize?: number } = {},
): ProcessScoreTimeSeriesPoint[] {
  const windowSize = opts.windowSize ?? DEFAULT_WINDOW_SIZE
  const sorted = [...sessions].sort((a, b) => a.date.localeCompare(b.date))

  return sorted.map((session, i) => {
    const windowStart = Math.max(0, i - windowSize + 1)
    const window = sorted.slice(windowStart, i + 1)
    const result = computeProcessScore(window)
    return { ...result, sessionId: session.sessionId, date: session.date }
  })
}
