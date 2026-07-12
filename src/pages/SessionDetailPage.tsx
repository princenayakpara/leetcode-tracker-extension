import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'
import { PageContainer } from '../components/layout/PageContainer'
import { SessionHeader } from '../components/session-detail/SessionHeader'
import { CodeEvolutionSection } from '../components/session-detail/CodeEvolutionSection'
import { EventTimeline } from '../components/session-detail/EventTimeline'
import { LoadingState } from '../components/common/LoadingState'
import { ErrorState } from '../components/common/ErrorState'
import { EmptyState } from '../components/common/EmptyState'
import { useUserSessions } from '../hooks/api/useUserSessions'
import { useSessionDetail } from '../hooks/api/useSessionDetail'
import { useProcessScoreSeries } from '../hooks/useProcessScoreSeries'

/**
 * Deep-dive for a single attempt, routed by sessionId (not problem slug) — a user can
 * have multiple sessions on the same problem, and each is a distinct attempt worth its
 * own URL rather than one attempt shadowing the others. The problem's slug/title is
 * shown as page content (via SessionHeader), not encoded in the URL. sessionId is used
 * both to fetch full event detail and to look up this session's Process Score from the
 * same trailing-window series the Sessions table's own column already showed, so the
 * two numbers always agree.
 */
export function SessionDetailPage() {
  const { username = '', sessionId = '' } = useParams<{ username: string; sessionId: string }>()

  const sessionsQuery = useUserSessions(username)
  const sessions = sessionsQuery.data?.data

  const session = useMemo(() => sessions?.find((s) => s.sessionId === sessionId), [sessions, sessionId])

  const { series } = useProcessScoreSeries(sessions)
  const scoreBySessionId = useMemo(() => new Map(series.map((p) => [p.sessionId, p.score])), [series])

  const detailQuery = useSessionDetail(sessionId, username)

  if (sessionsQuery.isLoading) {
    return (
      <PageContainer>
        <LoadingState message={`Loading ${username}'s sessions…`} />
      </PageContainer>
    )
  }

  if (sessionsQuery.isError) {
    return (
      <PageContainer>
        <ErrorState error={sessionsQuery.error} username={username} />
      </PageContainer>
    )
  }

  if (!session) {
    return (
      <PageContainer>
        <EmptyState message={`Session "${sessionId}" was not found for ${username}.`} />
        <div className="mt-4 text-center">
          <Link to={`/${username}`} className="text-sm font-medium text-blue-600 hover:underline">
            Back to profile
          </Link>
        </div>
      </PageContainer>
    )
  }

  return (
    <PageContainer>
      <div className="mb-4">
        <Link to={`/${username}`} className="text-sm font-medium text-blue-600 hover:underline">
          ← Back to {username}'s profile
        </Link>
      </div>

      <SessionHeader
        username={username}
        session={session}
        score={scoreBySessionId.get(session.sessionId)}
        sampleSize={sessions?.length ?? 0}
      />

      <div className="mt-6 space-y-6">
        {detailQuery.isLoading && <LoadingState message="Loading session timeline…" />}
        {detailQuery.isError && <ErrorState error={detailQuery.error} />}
        {detailQuery.isSuccess && (
          <>
            <CodeEvolutionSection events={detailQuery.data.data.events} />
            <EventTimeline events={detailQuery.data.data.events} />
          </>
        )}
      </div>
    </PageContainer>
  )
}
