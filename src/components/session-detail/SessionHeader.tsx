import { Link } from 'react-router-dom'
import { Avatar } from '../common/Avatar'
import { ProcessScoreBadge } from '../common/ProcessScoreBadge'
import { DIFFICULTY_BADGE_CLASSES } from '../../utils/difficulty'
import { VERDICT_BADGE_CLASSES } from '../../utils/verdict'
import { formatDate, formatMs } from '../../utils/format'
import type { EnrichedSession } from '../../api/types'

export interface SessionHeaderProps {
  username: string
  session: EnrichedSession
  score?: number
  sampleSize: number
}

/** Mirrors ProfileHeader's layout — same avatar/badge/stat-row shape, one level down
 *  (a single session instead of the whole profile). `score`/`sampleSize` come from the
 *  same trailing-window Process Score series the Sessions table's per-row column uses,
 *  so this badge is byte-identical to what that row already showed. */
export function SessionHeader({ username, session, score, sampleSize }: SessionHeaderProps) {
  return (
    <div className="rounded-lg border border-border bg-surface p-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Avatar username={username} size={48} />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-semibold text-text-primary">{session.title}</h1>
              {session.difficulty && (
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${DIFFICULTY_BADGE_CLASSES[session.difficulty]}`}>
                  {session.difficulty}
                </span>
              )}
            </div>
            <p className="text-sm text-text-secondary">
              <Link to={`/${username}`} className="font-medium text-accent hover:underline">
                {username}
              </Link>
              {' · '}
              {formatDate(session.startedAt)} · {formatMs(session.activeMs)} active · {session.language}
            </p>
          </div>
        </div>
        {score !== undefined && <ProcessScoreBadge score={score} sampleSize={sampleSize} size="lg" />}
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-border pt-4 sm:grid-cols-4">
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-text-secondary">Verdict</dt>
          <dd className="mt-1">
            <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${VERDICT_BADGE_CLASSES[session.verdict]}`}>
              {session.verdict}
            </span>
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-text-secondary">Runs</dt>
          <dd className="text-lg font-semibold text-text-primary">{session.runs}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-text-secondary">Submits</dt>
          <dd className="text-lg font-semibold text-text-primary">{session.submits}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-text-secondary">Paste?</dt>
          <dd className="text-lg font-semibold text-text-primary">
            {session.pasteEvent.occurred ? `Yes (${session.pasteEvent.pastedLines}L)` : 'No'}
          </dd>
        </div>
      </dl>
    </div>
  )
}
