import { Link, useParams } from 'react-router-dom'
import { PageContainer } from '../components/layout/PageContainer'

/** Stub — full session deep-dive (/stats/:username/:slug) is a later slice. This
 *  exists now so the Sessions table's row click has somewhere to land. */
export function SessionDetailPage() {
  const { username, slug } = useParams<{ username: string; slug: string }>()

  return (
    <PageContainer>
      <div className="rounded-lg border border-slate-200 bg-white p-8 text-center shadow-sm">
        <p className="text-sm text-slate-500">Session deep-dive is coming soon.</p>
        <p className="mt-1 text-xs text-slate-400">
          {username} · {slug}
        </p>
        <Link to={`/${username}`} className="mt-4 inline-block text-sm font-medium text-blue-600 hover:underline">
          Back to profile
        </Link>
      </div>
    </PageContainer>
  )
}
