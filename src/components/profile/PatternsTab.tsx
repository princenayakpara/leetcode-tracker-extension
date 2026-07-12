import { PasteAnalysisSection } from './patterns/PasteAnalysisSection'
import { ErrorRecoverySection } from './patterns/ErrorRecoverySection'
import { EditBehaviorTiles } from './patterns/EditBehaviorTiles'
import type { EnrichedSession } from '../../api/types'

export function PatternsTab({ sessions }: { sessions: EnrichedSession[] }) {
  return (
    <div className="space-y-6 py-6">
      <PasteAnalysisSection sessions={sessions} />
      <ErrorRecoverySection sessions={sessions} />
      <EditBehaviorTiles sessions={sessions} />
    </div>
  )
}
