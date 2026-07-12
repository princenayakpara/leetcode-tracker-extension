import { useParams } from 'react-router-dom'
import { PageContainer } from '../components/layout/PageContainer'
import { ProfileHeader } from '../components/profile/ProfileHeader'
import { ProfileTabs } from '../components/profile/ProfileTabs'
import { OverviewTab } from '../components/profile/OverviewTab'
import { SessionsTab } from '../components/profile/SessionsTab'
import { PatternsTab } from '../components/profile/PatternsTab'
import { LoadingState } from '../components/common/LoadingState'
import { ErrorState } from '../components/common/ErrorState'
import { MockDataNote } from '../components/common/MockDataNote'
import { useUserStats } from '../hooks/api/useUserStats'
import { useUserSessions } from '../hooks/api/useUserSessions'
import { useProfileFilters } from '../hooks/useProfileFilters'

export function ProfilePage() {
  const { username = '' } = useParams<{ username: string }>()
  const { filters, setTab, setDifficulty, setVerdict, setDateRange, setPage, setSort } = useProfileFilters()

  const statsQuery = useUserStats(username)
  const sessionsQuery = useUserSessions(username)

  if (statsQuery.isLoading || sessionsQuery.isLoading) {
    return (
      <PageContainer>
        <LoadingState message={`Loading ${username}'s profile…`} />
      </PageContainer>
    )
  }

  if (statsQuery.isError) {
    return (
      <PageContainer>
        <ErrorState error={statsQuery.error} username={username} />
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

  const stats = statsQuery.data!.data
  const sessions = sessionsQuery.data!.data

  return (
    <PageContainer>
      <ProfileHeader username={username} stats={stats} sessions={sessions} />
      <MockDataNote />
      <div className="mt-6">
        <ProfileTabs active={filters.tab} onChange={setTab} />

        {filters.tab === 'overview' && (
          <OverviewTab stats={stats} sessions={sessions} difficulty={filters.difficulty} onDifficultyChange={setDifficulty} />
        )}

        {filters.tab === 'sessions' && (
          <SessionsTab
            username={username}
            sessions={sessions}
            difficulty={filters.difficulty}
            verdict={filters.verdict}
            dateFrom={filters.dateFrom}
            dateTo={filters.dateTo}
            page={filters.page}
            sortBy={filters.sortBy}
            sortDir={filters.sortDir}
            onDifficultyChange={setDifficulty}
            onVerdictChange={setVerdict}
            onDateRangeChange={setDateRange}
            onPageChange={setPage}
            onSortChange={setSort}
          />
        )}

        {filters.tab === 'patterns' && <PatternsTab sessions={sessions} />}
      </div>
    </PageContainer>
  )
}
