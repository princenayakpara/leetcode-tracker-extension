// Shapes mirror the real Mongoose schemas in leetcode-tracker-backend (src/models/*.js) 1:1,
// plus derived types used only on the frontend (EnrichedSession, LeaderboardRow, etc).

export type Difficulty = 'Easy' | 'Medium' | 'Hard'

export type Verdict = 'Accepted' | 'Wrong Answer' | 'TLE' | 'RE' | 'CE'

export type ErrorType = 'WA' | 'TLE' | 'RE' | 'CE'

/** GET /api/users/:username/stats — real backend Stats document. */
export interface Stats {
  leetcodeUsername: string
  totalSessions: number
  byDifficulty: Record<Difficulty, DifficultyStats>
  totalPasteEvents: number
  avgRunsBeforeSubmit: number
  avgActiveMs: number
  lastActiveAt: string
  updatedAt: string
}

export interface DifficultyStats {
  count: number
  avgActiveMs: number
  avgAttempts: number
}

/**
 * A row from GET /api/users/:username/sessions. This is the REAL backend Session
 * document shape. Note it has NO verdict/runs/submits/paste fields — those only
 * exist inside per-session events (GET /api/sessions/:sessionId), which the list
 * endpoint deliberately omits for pagination performance. See SessionMockExtras.
 */
export interface Session {
  sessionId: string
  leetcodeUsername: string
  problemSlug: string
  questionId: string
  title: string
  difficulty: Difficulty | null
  topicTags: string[]
  language: string
  startedAt: string
  endedAt: string | null
  activeMs: number
  totalEvents: number
  createdAt: string
  updatedAt: string
}

export type EventType =
  | 'edit_snapshot'
  | 'paste'
  | 'run_verdict'
  | 'submit_verdict'
  | 'tab_blur'
  | 'tab_focus'
  | 'session_start'
  | 'session_end'
  | 'question_meta'

interface EventBase {
  sessionId: string
  leetcodeUsername: string
  ts: string
}

/** GET /api/sessions/:sessionId events — discriminated union keyed on `type`. */
export type Event = EventBase &
  (
    | {
        type: 'edit_snapshot'
        payload: {
          code: string
          length: number
          lineCount: number
          linesAdded: number
          linesRemoved: number
          language: string
        }
      }
    | {
        type: 'paste'
        payload: {
          pastedLength: number
          pastedLines: number
          pctOfCurrentCode: number
        }
      }
    | {
        type: 'run_verdict'
        payload: {
          statusMsg: string
          totalCorrect: number
          totalTestcases: number
          isRun: boolean
          lastTestcase: string
          codeOutput: string
          expectedOutput: string
        }
      }
    | {
        type: 'submit_verdict'
        payload: {
          statusMsg: string
          runtime: string
          memory: string
          totalCorrect: number
          totalTestcases: number
          isRun: boolean
          submissionId: string
        }
      }
    | {
        type: 'question_meta'
        payload: {
          difficulty: Difficulty
          questionId: string
          title: string
          titleSlug: string
          topicTags: string[]
        }
      }
    | { type: 'tab_blur' | 'tab_focus' | 'session_start'; payload: Record<string, never> }
    | { type: 'session_end'; payload: { activeMs: number } }
  )

/**
 * MOCKED per-session fields (see api/mock/mockGenerator.ts). These never exist on
 * the real Session document — they're derived from events, which the bulk list
 * endpoint doesn't return. Deterministically seeded per sessionId.
 */
export interface SessionMockExtras {
  verdict: Verdict
  runs: number
  submits: number
  pasteEvent: {
    occurred: boolean
    pastedLines: number
    pctOfCode: number
  }
  errorType: ErrorType | null
  attemptsToRecover: number
  editSnapshotCount: number
  avgIdleGapMs: number
}

export type EnrichedSession = Session & SessionMockExtras

/** MOCKED — no backend endpoint exists. See api/mocked.ts. */
export interface LeaderboardRow {
  rank: number
  username: string
  problemsThisWeek: number
  avgAttempts: number
  pasteRate: number
  score: number
}

/** MOCKED — no backend endpoint exists. See api/mocked.ts. */
export interface ProcessScoreApiResult {
  username: string
  current: number
  breakdown: {
    acceptanceRate: number
    consistencyScore: number
    independenceScore: number
    efficiencyScore: number
  }
  trend: Array<{ date: string; score: number }>
}

/**
 * Wrapper for the 3 real-with-fallback endpoints. `source: 'mock'` means the live
 * backend was unreachable and this is synthetic data — lets the UI optionally show
 * a "demo data" indicator without ever hiding a genuine HTTP error (see api/client.ts).
 */
export interface WithSource<T> {
  data: T
  source: 'live' | 'mock'
}
