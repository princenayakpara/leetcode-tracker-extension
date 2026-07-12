import { VERDICT_BADGE_CLASSES } from '../../utils/verdict'
import type { Event, Verdict } from '../../api/types'

const timeOfDay = (ts: string) => new Date(ts).toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit', second: '2-digit' })

const EVENT_LABELS: Record<Event['type'], string> = {
  session_start: 'Session started',
  question_meta: 'Opened problem',
  edit_snapshot: 'Edit snapshot',
  paste: 'Paste detected',
  run_verdict: 'Run',
  submit_verdict: 'Submit',
  tab_blur: 'Switched away from tab',
  tab_focus: 'Returned to tab',
  session_end: 'Session ended',
}

const EVENT_DOT_CLASSES: Record<Event['type'], string> = {
  session_start: 'bg-slate-400',
  question_meta: 'bg-slate-400',
  edit_snapshot: 'bg-blue-400',
  paste: 'bg-amber-500',
  run_verdict: 'bg-slate-400',
  submit_verdict: 'bg-slate-400',
  tab_blur: 'bg-slate-300',
  tab_focus: 'bg-slate-300',
  session_end: 'bg-slate-400',
}

function verdictBadgeFor(statusMsg: string) {
  const verdict = (['Accepted', 'Wrong Answer', 'TLE', 'RE', 'CE'] as Verdict[]).find((v) => v === statusMsg)
  if (!verdict) return null
  return <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${VERDICT_BADGE_CLASSES[verdict]}`}>{statusMsg}</span>
}

function EventDetail({ event }: { event: Event }) {
  switch (event.type) {
    case 'edit_snapshot':
      return (
        <span className="text-slate-500">
          {event.payload.lineCount} lines
          {event.payload.linesAdded > 0 && <span className="text-green-700"> +{event.payload.linesAdded}</span>}
          {event.payload.linesRemoved > 0 && <span className="text-red-700"> -{event.payload.linesRemoved}</span>}
        </span>
      )
    case 'paste':
      return (
        <span className="text-amber-700">
          {event.payload.pastedLines} lines pasted ({(event.payload.pctOfCurrentCode * 100).toFixed(0)}% of code)
        </span>
      )
    case 'run_verdict':
      return (
        <span className="flex items-center gap-2 text-slate-500">
          {verdictBadgeFor(event.payload.statusMsg) ?? event.payload.statusMsg}
          <span>
            {event.payload.totalCorrect}/{event.payload.totalTestcases} passed
          </span>
        </span>
      )
    case 'submit_verdict':
      return (
        <span className="flex items-center gap-2 text-slate-500">
          {verdictBadgeFor(event.payload.statusMsg) ?? event.payload.statusMsg}
          <span>
            {event.payload.totalCorrect}/{event.payload.totalTestcases} passed · {event.payload.runtime} · {event.payload.memory}
          </span>
        </span>
      )
    case 'question_meta':
      return <span className="text-slate-500">{event.payload.title}</span>
    case 'session_end':
      return <span className="text-slate-500">Active time: {Math.round(event.payload.activeMs / 60_000)}m</span>
    default:
      return null
  }
}

/** Full per-event chronological log for this session — the "deep-dive" the Sessions
 *  table's row click promises. Every event type in the discriminated union gets a
 *  row; unhandled fields just show the type label with no detail. */
export function EventTimeline({ events }: { events: Event[] }) {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-4 shadow-sm">
      <h3 className="mb-3 text-sm font-semibold text-slate-900">Event Timeline</h3>
      <ol className="space-y-0">
        {events.map((event, i) => (
          <li key={i} className="flex gap-3 border-l-2 border-slate-100 py-2 pl-4 last:pb-0">
            <span className={`mt-1.5 -ml-[21px] h-2.5 w-2.5 shrink-0 rounded-full ${EVENT_DOT_CLASSES[event.type]}`} />
            <span className="w-20 shrink-0 text-xs text-slate-500">{timeOfDay(event.ts)}</span>
            <span className="w-36 shrink-0 text-sm font-medium text-slate-700">{EVENT_LABELS[event.type]}</span>
            <span className="text-sm">
              <EventDetail event={event} />
            </span>
          </li>
        ))}
        {events.length === 0 && <li className="py-8 text-center text-sm text-slate-500">No events recorded for this session.</li>}
      </ol>
    </div>
  )
}
