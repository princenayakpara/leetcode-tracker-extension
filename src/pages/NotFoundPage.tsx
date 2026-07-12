import { Link } from 'react-router-dom'
import { PageContainer } from '../components/layout/PageContainer'

export function NotFoundPage() {
  return (
    <PageContainer>
      <div className="rounded-lg border border-border bg-surface p-8 text-center">
        <p className="text-sm font-medium text-text-primary">Page not found.</p>
        <Link to="/" className="mt-4 inline-block text-sm font-medium text-accent hover:underline">
          Back home
        </Link>
      </div>
    </PageContainer>
  )
}
