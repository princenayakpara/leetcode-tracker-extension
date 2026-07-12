import { apiFetch, NetworkUnreachableError } from './client'
import { mockStats } from './mock/mockGenerator'
import type { Stats, WithSource } from './types'

/**
 * GET /api/users/:username/stats — real backend endpoint.
 * Falls back to synthetic stats only when the backend is unreachable (offline dev/demo).
 * A genuine 404 ("user not found") is rethrown so the UI shows a real error state.
 */
export async function getUserStats(username: string): Promise<WithSource<Stats>> {
  try {
    const data = await apiFetch<Stats>(`/api/users/${encodeURIComponent(username)}/stats`)
    return { data, source: 'live' }
  } catch (err) {
    if (err instanceof NetworkUnreachableError) {
      console.warn(`[api] backend unreachable, using mock stats for "${username}"`)
      return { data: mockStats(username), source: 'mock' }
    }
    throw err
  }
}
