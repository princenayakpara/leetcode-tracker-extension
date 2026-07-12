import { PasteAnalysisSection } from './patterns/PasteAnalysisSection'
import { ErrorRecoverySection } from './patterns/ErrorRecoverySection'
import { EditBehaviorTiles } from './patterns/EditBehaviorTiles'
import { EmptyState } from '../common/EmptyState'
import type { EnrichedSession } from '../../api/types'

export function PatternsTab({ sessions }: { sessions: EnrichedSession[] }) {
  if (sessions.length === 0) {
    return (
      <div className="py-6">
        <EmptyState message="No sessions recorded yet." />
      </div>
    )
  }

  return (
    <div className="space-y-6 py-6">
      <PasteAnalysisSection sessions={sessions} />
      <ErrorRecoverySection sessions={sessions} />
      <EditBehaviorTiles sessions={sessions} />
    </div>
  )
}
