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
    <div className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Avatar username={username} size={48} />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-xl font-semibold text-slate-900">{session.title}</h1>
              {session.difficulty && (
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${DIFFICULTY_BADGE_CLASSES[session.difficulty]}`}>
                  {session.difficulty}
                </span>
              )}
            </div>
            <p className="text-sm text-slate-500">
              <Link to={`/${username}`} className="font-medium text-blue-600 hover:underline">
                {username}
              </Link>
              {' · '}
              {formatDate(session.startedAt)} · {formatMs(session.activeMs)} active · {session.language}
            </p>
          </div>
        </div>
        {score !== undefined && <ProcessScoreBadge score={score} sampleSize={sampleSize} size="lg" />}
      </div>

      <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-slate-100 pt-4 sm:grid-cols-4">
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Verdict</dt>
          <dd className="mt-1">
            <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${VERDICT_BADGE_CLASSES[session.verdict]}`}>
              {session.verdict}
            </span>
          </dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Runs</dt>
          <dd className="text-lg font-semibold text-slate-900">{session.runs}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Submits</dt>
          <dd className="text-lg font-semibold text-slate-900">{session.submits}</dd>
        </div>
        <div>
          <dt className="text-xs font-medium uppercase tracking-wide text-slate-500">Paste?</dt>
          <dd className="text-lg font-semibold text-slate-900">
            {session.pasteEvent.occurred ? `Yes (${session.pasteEvent.pastedLines}L)` : 'No'}
          </dd>
        </div>
      </dl>
    </div>
  )
}
