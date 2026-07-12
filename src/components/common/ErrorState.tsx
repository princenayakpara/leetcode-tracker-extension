import { HttpError } from '../../api/client'

/** Renders a genuine error (an HttpError bubbled up from api/client.ts — see the
 *  HttpError vs NetworkUnreachableError split there). Network-unreachable errors
 *  never reach this component; they're caught and resolved to mock data upstream. */
export function ErrorState({ error, username }: { error: unknown; username?: string }) {
  const isNotFound = error instanceof HttpError && error.status === 404

  return (
    <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-difficulty-hard/30 bg-difficulty-hard/10 py-16 text-center">
      <p className="text-sm font-medium text-difficulty-hard">
        {isNotFound ? `No user found${username ? ` for "${username}"` : ''}.` : 'Something went wrong loading this data.'}
      </p>
      {!isNotFound && error instanceof Error && <p className="text-xs text-difficulty-hard/80">{error.message}</p>}
    </div>
  )
}
