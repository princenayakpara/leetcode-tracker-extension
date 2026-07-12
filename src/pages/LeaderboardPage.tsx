import { useState } from 'react'
import { PageContainer } from '../components/layout/PageContainer'
import { LeaderboardTabs } from '../components/leaderboard/LeaderboardTabs'
import { LeaderboardSearch } from '../components/leaderboard/LeaderboardSearch'
import { LeaderboardTable } from '../components/leaderboard/LeaderboardTable'
import { LoadingState } from '../components/common/LoadingState'
import { ErrorState } from '../components/common/ErrorState'
import { MockDataNote } from '../components/common/MockDataNote'
import { useLeaderboard } from '../hooks/api/useLeaderboard'
import { useLeaderboardFilters } from '../hooks/useLeaderboardFilters'

export function LeaderboardPage() {
  const { period, setPeriod } = useLeaderboardFilters()
  const leaderboardQuery = useLeaderboard(period)
  const [highlightedUsername, setHighlightedUsername] = useState<string | undefined>(undefined)

  const handleFind = (username: string): boolean => {
    const rows = leaderboardQuery.data ?? []
    const match = rows.find((r) => r.username.toLowerCase() === username.toLowerCase())
    if (!match) {
      setHighlightedUsername(undefined)
      return false
    }

    setHighlightedUsername(match.username)
    document.getElementById(`row-${match.username}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    return true
  }

  return (
    <PageContainer>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold text-text-primary">Leaderboard</h1>
          <p className="text-sm text-text-secondary">Top 100 by Process Score.</p>
          <MockDataNote />
        </div>
        <LeaderboardSearch onFind={handleFind} />
      </div>

      <div className="mt-6">
        <LeaderboardTabs
          active={period}
          onChange={(next) => {
            setPeriod(next)
            setHighlightedUsername(undefined)
          }}
        />

        <div className="py-6">
          {leaderboardQuery.isLoading && <LoadingState message="Loading leaderboard…" />}
          {leaderboardQuery.isError && <ErrorState error={leaderboardQuery.error} />}
          {leaderboardQuery.isSuccess && (
            <LeaderboardTable rows={leaderboardQuery.data} highlightedUsername={highlightedUsername} />
          )}
        </div>
      </div>
    </PageContainer>
  )
}
