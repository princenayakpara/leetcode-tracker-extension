import { useParams } from 'react-router-dom'
import { PageContainer } from '../components/layout/PageContainer'
import { CompareColumn } from '../components/compare/CompareColumn'

export function ComparePage() {
  const { u1 = '', u2 = '' } = useParams<{ u1: string; u2: string }>()

  return (
    <PageContainer>
      <div>
        <h1 className="text-xl font-semibold text-text-primary">Compare</h1>
        <p className="text-sm text-text-secondary">
          {u1} vs {u2}
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <CompareColumn username={u1} />
        <CompareColumn username={u2} />
      </div>
    </PageContainer>
  )
}
