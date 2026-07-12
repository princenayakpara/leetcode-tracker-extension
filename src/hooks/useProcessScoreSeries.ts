import { useMemo } from 'react'
import type { EnrichedSession } from '../api/types'
import {
  computeProcessScore,
  computeProcessScoreTimeSeries,
  sessionToProcessScoreInput,
  type ProcessScoreResult,
  type ProcessScoreTimeSeriesPoint,
} from '../utils/processScore'

/**
 * Local useMemo derivation over already-fetched sessions — NOT a network/mock-generation
 * round trip via api.getProcessScore. This is what the profile header badge AND the
 * Overview trend chart both consume, guaranteeing byte-identical numbers to the Sessions
 * table's per-row Process Score column (same enriched sessions, same formula call).
 */
export function useProcessScoreSeries(
  sessions: EnrichedSession[] | undefined,
  opts: { windowSize?: number } = {},
): { current: ProcessScoreResult; series: ProcessScoreTimeSeriesPoint[] } {
  const windowSize = opts.windowSize
  return useMemo(() => {
    if (!sessions || sessions.length === 0) {
      return { current: computeProcessScore([]), series: [] }
    }
    const inputs = sessions.map(sessionToProcessScoreInput)
    return {
      current: computeProcessScore(inputs),
      series: computeProcessScoreTimeSeries(inputs, { windowSize }),
    }
  }, [sessions, windowSize])
}
