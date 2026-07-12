import { apiFetch, NetworkUnreachableError } from './client'
import { mockSessionDetail, mockSessionsList } from './mock/mockGenerator'
import type { Event, Session, WithSource } from './types'

interface SessionsPage {
  sessions: Session[]
  total: number
  page: number
  pages: number
}

const PAGE_LIMIT = 100

/**
 * GET /api/users/:username/sessions — real backend endpoint. The backend paginates
 * (no server-side filters, and `verdict` doesn't exist server-side at all — see
 * SessionMockExtras), so this loops all pages internally and returns the full list.
 * Client-side filtering/sorting/pagination then happens over this cached array
 * (see hooks/useFilteredSessions.ts). Falls back to a synthetic list only when the
 * backend is unreachable.
 */
export async function getUserSessions(username: string): Promise<WithSource<Session[]>> {
  try {
    const all: Session[] = []
    let page = 1
    let pages = 1
    do {
      const res = await apiFetch<SessionsPage>(
        `/api/users/${encodeURIComponent(username)}/sessions?page=${page}&limit=${PAGE_LIMIT}`,
      )
      all.push(...res.sessions)
      pages = res.pages
      page += 1
    } while (page <= pages)

    return { data: all, source: 'live' }
  } catch (err) {
    if (err instanceof NetworkUnreachableError) {
      console.warn(`[api] backend unreachable, using mock sessions for "${username}"`)
      return { data: mockSessionsList(username), source: 'mock' }
    }
    throw err
  }
}

/**
 * GET /api/sessions/:sessionId — real backend endpoint, returns a session plus all
 * of its events. Falls back to a synthetic session+events only when unreachable.
 * `username` is optional context (not part of the real endpoint's contract) that lets
 * the mock fallback reuse that user's already-generated session list, so the detail
 * timeline agrees with what the Sessions table showed for the same sessionId — see
 * mockSessionDetail's doc comment.
 */
export async function getSessionDetail(
  sessionId: string,
  username?: string,
): Promise<WithSource<{ session: Session; events: Event[] }>> {
  try {
    const data = await apiFetch<{ session: Session; events: Event[] }>(
      `/api/sessions/${encodeURIComponent(sessionId)}`,
    )
    return { data, source: 'live' }
  } catch (err) {
    if (err instanceof NetworkUnreachableError) {
      console.warn(`[api] backend unreachable, using mock session detail for "${sessionId}"`)
      return { data: mockSessionDetail(sessionId, username), source: 'mock' }
    }
    throw err
  }
}
