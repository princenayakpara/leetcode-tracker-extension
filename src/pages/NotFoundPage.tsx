import { Link } from 'react-router-dom'
import { PageContainer } from '../components/layout/PageContainer'

export function NotFoundPage() {
  return (
    <PageContainer>
      <div className="rounded-lg border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-sm font-medium text-slate-900">Page not found.</p>
        <Link to="/" className="mt-4 inline-block text-sm font-medium text-blue-600 hover:underline">
          Back home
        </Link>
      </div>
    </PageContainer>
  )
}
