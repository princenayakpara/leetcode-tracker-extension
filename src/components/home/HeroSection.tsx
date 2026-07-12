import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { extractLeetCodeUsername } from '../../utils/username'

export function HeroSection() {
  const [username, setUsername] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const resolved = extractLeetCodeUsername(username)
    if (resolved) navigate(`/${resolved}`)
  }

  return (
    <div className="mx-auto max-w-2xl py-16 text-center">
      <h1 className="text-3xl font-semibold text-slate-900 sm:text-4xl">See how you code, not just what you solved.</h1>
      <p className="mt-3 text-base text-slate-500">
        LeetCode Process Tracker analyzes your attempt patterns, edit cadence, and paste behavior — the process
        signals behind the outcome.
      </p>

      <form className="mx-auto mt-8 flex max-w-md gap-2" onSubmit={handleSubmit}>
        <label htmlFor="hero-username" className="sr-only">
          Enter a LeetCode username
        </label>
        <input
          id="hero-username"
          type="text"
          placeholder="Enter a LeetCode username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="flex-1 rounded-md border border-slate-300 px-3 py-2 text-sm"
        />
        <button type="submit" className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800">
          View profile
        </button>
      </form>
      <p className="mt-3 text-xs text-slate-500">
        Not sure whose data to look up?{' '}
        <a href="#sample-profile" className="font-medium text-blue-600 hover:underline">
          See a sample profile
        </a>{' '}
        below.
      </p>
    </div>
  )
}
