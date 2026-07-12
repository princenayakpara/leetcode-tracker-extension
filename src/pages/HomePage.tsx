import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { PageContainer } from '../components/layout/PageContainer'

/** Placeholder — the full landing page (hero, "how it works", sample profile preview,
 *  research blurb, extension CTA) is a later slice. This exists so "/" isn't dead
 *  while the profile page is being built/demoed. */
export function HomePage() {
  const [username, setUsername] = useState('')
  const navigate = useNavigate()

  return (
    <PageContainer>
      <div className="mx-auto max-w-md py-16 text-center">
        <h1 className="text-2xl font-semibold text-slate-900">LeetCode Process Tracker</h1>
        <p className="mt-2 text-sm text-slate-500">See how you code, not just what you solved.</p>
        <form
          className="mt-6 flex gap-2"
          onSubmit={(e) => {
            e.preventDefault()
            if (username.trim()) navigate(`/${username.trim()}`)
          }}
        >
          <input
            type="text"
            placeholder="Enter a username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm"
          />
          <button type="submit" className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800">
            View profile
          </button>
        </form>
      </div>
    </PageContainer>
  )
}
