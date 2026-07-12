// MOCKED DATA — everything in this file is synthetic. Used as a fallback when the real
// backend (leetcode-tracker-backend) is unreachable, and unconditionally for the
// per-session verdict/runs/submits/paste/error fields that the real Session document
// never carries (see SessionMockExtras in ../types.ts) and for the leaderboard, which
// has no backend endpoint at all.
//
// Everything here is deterministic: every random draw is seeded off a stable string key
// (sessionId, username, or a composite of the two) via createRng(), never Date.now() or
// Math.random(). Reloading the page produces byte-identical mock data.

import type {
  Difficulty,
  ErrorType,
  Event,
  EnrichedSession,
  Session,
  SessionMockExtras,
  Stats,
  Verdict,
} from '../types'
import { createRng } from './seededRandom'

const PROBLEM_POOL: Array<{ slug: string; title: string; questionId: string; difficulty: Difficulty; tags: string[] }> = [
  { slug: 'two-sum', title: 'Two Sum', questionId: '1', difficulty: 'Easy', tags: ['Array', 'Hash Table'] },
  { slug: 'valid-parentheses', title: 'Valid Parentheses', questionId: '20', difficulty: 'Easy', tags: ['Stack', 'String'] },
  { slug: 'merge-two-sorted-lists', title: 'Merge Two Sorted Lists', questionId: '21', difficulty: 'Easy', tags: ['Linked List'] },
  { slug: 'best-time-to-buy-and-sell-stock', title: 'Best Time to Buy and Sell Stock', questionId: '121', difficulty: 'Easy', tags: ['Array', 'DP'] },
  { slug: 'valid-anagram', title: 'Valid Anagram', questionId: '242', difficulty: 'Easy', tags: ['Hash Table', 'String'] },
  { slug: 'binary-search', title: 'Binary Search', questionId: '704', difficulty: 'Easy', tags: ['Array', 'Binary Search'] },
  { slug: 'add-two-numbers', title: 'Add Two Numbers', questionId: '2', difficulty: 'Medium', tags: ['Linked List', 'Math'] },
  { slug: 'longest-substring-without-repeating-characters', title: 'Longest Substring Without Repeating Characters', questionId: '3', difficulty: 'Medium', tags: ['Hash Table', 'String', 'Sliding Window'] },
  { slug: '3sum', title: '3Sum', questionId: '15', difficulty: 'Medium', tags: ['Array', 'Two Pointers'] },
  { slug: 'group-anagrams', title: 'Group Anagrams', questionId: '49', difficulty: 'Medium', tags: ['Hash Table', 'String'] },
  { slug: 'permutations', title: 'Permutations', questionId: '46', difficulty: 'Medium', tags: ['Backtracking'] },
  { slug: 'rotate-image', title: 'Rotate Image', questionId: '48', difficulty: 'Medium', tags: ['Array', 'Matrix'] },
  { slug: 'coin-change', title: 'Coin Change', questionId: '322', difficulty: 'Medium', tags: ['DP', 'BFS'] },
  { slug: 'number-of-islands', title: 'Number of Islands', questionId: '200', difficulty: 'Medium', tags: ['DFS', 'BFS', 'Union Find'] },
  { slug: 'course-schedule', title: 'Course Schedule', questionId: '207', difficulty: 'Medium', tags: ['Graph', 'Topological Sort'] },
  { slug: 'median-of-two-sorted-arrays', title: 'Median of Two Sorted Arrays', questionId: '4', difficulty: 'Hard', tags: ['Array', 'Binary Search'] },
  { slug: 'regular-expression-matching', title: 'Regular Expression Matching', questionId: '10', difficulty: 'Hard', tags: ['String', 'DP'] },
  { slug: 'merge-k-sorted-lists', title: 'Merge k Sorted Lists', questionId: '23', difficulty: 'Hard', tags: ['Linked List', 'Heap'] },
  { slug: 'trapping-rain-water', title: 'Trapping Rain Water', questionId: '42', difficulty: 'Hard', tags: ['Array', 'Two Pointers', 'Stack'] },
  { slug: 'word-ladder', title: 'Word Ladder', questionId: '127', difficulty: 'Hard', tags: ['BFS', 'Hash Table'] },
]

const LANGUAGES = ['javascript', 'python3', 'java', 'cpp']

const ERROR_TYPE_TO_VERDICT: Record<ErrorType, Verdict> = {
  WA: 'Wrong Answer',
  TLE: 'TLE',
  RE: 'RE',
  CE: 'CE',
}

const DAY_MS = 24 * 60 * 60 * 1000

/** Deterministic synthetic session list for a user, used when GET /sessions is unreachable. */
export function mockSessionsList(username: string, count = 40): Session[] {
  const rng = createRng(`${username}:sessions`)
  const sessions: Session[] = []

  for (let i = 0; i < count; i++) {
    const problem = rng.pick(PROBLEM_POOL)
    const sessionId = `mock-${username}-${i}`
    const daysAgo = rng.int(0, 89)
    const startedAt = new Date(Date.now() - daysAgo * DAY_MS - rng.int(0, DAY_MS - 1))
    const activeMs = rng.int(3 * 60_000, 40 * 60_000)
    const endedAt = new Date(startedAt.getTime() + activeMs + rng.int(0, 5 * 60_000))
    const totalEvents = rng.int(6, 60)

    sessions.push({
      sessionId,
      leetcodeUsername: username,
      problemSlug: problem.slug,
      questionId: problem.questionId,
      title: problem.title,
      difficulty: problem.difficulty,
      topicTags: problem.tags,
      language: rng.pick(LANGUAGES),
      startedAt: startedAt.toISOString(),
      endedAt: endedAt.toISOString(),
      activeMs,
      totalEvents,
      createdAt: startedAt.toISOString(),
      updatedAt: endedAt.toISOString(),
    })
  }

  return sessions.sort((a, b) => b.startedAt.localeCompare(a.startedAt))
}

/** Per-difficulty bias so mock data reads as plausible (Hard problems: more attempts, lower first-try accept). */
const DIFFICULTY_ACCEPT_WEIGHT: Record<Difficulty, number> = { Easy: 78, Medium: 55, Hard: 32 }

/**
 * Always applied to whatever session list results (real or mock) — verdict/runs/
 * submits/paste/errorType never exist on the real Session document either way.
 * Seeded per sessionId, so a session's mocked fields are identical everywhere it's
 * rendered (Sessions table, Patterns tab, future session detail page).
 */
export function enrichSessions(sessions: Session[], username: string): EnrichedSession[] {
  return sessions.map((session) => enrichOne(session, username))
}

function enrichOne(session: Session, username: string): EnrichedSession {
  const rng = createRng(`${session.sessionId}:${username}:enrich`)
  const difficulty = session.difficulty ?? 'Medium'
  const acceptWeight = DIFFICULTY_ACCEPT_WEIGHT[difficulty]

  const isAccepted = rng.bool(acceptWeight / 100)
  const runs = rng.int(1, difficulty === 'Hard' ? 12 : difficulty === 'Medium' ? 8 : 5)

  let verdict: Verdict
  let submits: number
  let errorType: ErrorType | null
  let attemptsToRecover: number

  if (isAccepted) {
    submits = rng.int(1, difficulty === 'Hard' ? 4 : 3)
    verdict = 'Accepted'
    if (submits > 1) {
      errorType = rng.pick<ErrorType>(['WA', 'TLE', 'RE', 'CE'])
      attemptsToRecover = submits - 1
    } else {
      errorType = null
      attemptsToRecover = 0
    }
  } else {
    submits = rng.int(1, 3)
    errorType = rng.weighted<ErrorType>([
      { value: 'WA', weight: 55 },
      { value: 'TLE', weight: 25 },
      { value: 'RE', weight: 12 },
      { value: 'CE', weight: 8 },
    ])
    verdict = ERROR_TYPE_TO_VERDICT[errorType]
    attemptsToRecover = 0
  }

  const pasteOccurred = rng.bool(0.22)
  const pasteEvent: SessionMockExtras['pasteEvent'] = pasteOccurred
    ? { occurred: true, pastedLines: rng.int(5, 120), pctOfCode: rng.float(0.05, 0.6) }
    : { occurred: false, pastedLines: 0, pctOfCode: 0 }

  const editSnapshotCount = Math.max(1, Math.round(session.totalEvents * rng.float(0.3, 0.6)))
  const avgIdleGapMs = rng.int(8_000, 150_000)

  return {
    ...session,
    verdict,
    runs: Math.max(runs, submits),
    submits,
    pasteEvent,
    errorType,
    attemptsToRecover,
    editSnapshotCount,
    avgIdleGapMs,
  }
}

/** Synthetic Stats doc, used only when GET /stats is unreachable. Built by aggregating
 *  a deterministic mock session set for the same username, so mockStats() and
 *  mockSessionsList() agree with each other when both are used together. */
export function mockStats(username: string): Stats {
  const sessions = enrichSessions(mockSessionsList(username), username)

  const byDifficulty: Stats['byDifficulty'] = {
    Easy: { count: 0, avgActiveMs: 0, avgAttempts: 0 },
    Medium: { count: 0, avgActiveMs: 0, avgAttempts: 0 },
    Hard: { count: 0, avgActiveMs: 0, avgAttempts: 0 },
  }

  const buckets: Record<Difficulty, EnrichedSession[]> = { Easy: [], Medium: [], Hard: [] }
  for (const s of sessions) {
    buckets[s.difficulty ?? 'Medium'].push(s)
  }

  for (const difficulty of Object.keys(buckets) as Difficulty[]) {
    const group = buckets[difficulty]
    byDifficulty[difficulty] = {
      count: group.length,
      avgActiveMs: average(group.map((s) => s.activeMs)),
      avgAttempts: average(group.map((s) => s.runs)),
    }
  }

  const totalPasteEvents = sessions.filter((s) => s.pasteEvent.occurred).length
  const lastActiveAt = sessions[0]?.startedAt ?? new Date().toISOString()

  return {
    leetcodeUsername: username,
    totalSessions: sessions.length,
    byDifficulty,
    totalPasteEvents,
    avgRunsBeforeSubmit: average(sessions.map((s) => s.runs)),
    avgActiveMs: average(sessions.map((s) => s.activeMs)),
    lastActiveAt,
    updatedAt: new Date().toISOString(),
  }
}

/**
 * Full session + event list, used when GET /sessions/:id is unreachable.
 *
 * When `username` is supplied, the underlying Session is looked up from that user's
 * mockSessionsList() (the SAME deterministic list useUserSessions() falls back to)
 * instead of being drawn independently — otherwise a session opened from the Sessions
 * table would show a different problem/difficulty/verdict/runs/submits in its detail
 * timeline than the row the user just clicked. Falls back to an independent draw only
 * when no username is given or the sessionId isn't found in that user's list (e.g. a
 * stale/foreign link) — this is a rare edge case, not the read path used by the app.
 */
export function mockSessionDetail(sessionId: string, username?: string): { session: Session; events: Event[] } {
  const rng = createRng(`${sessionId}:detail`)
  const knownSession = username ? mockSessionsList(username).find((s) => s.sessionId === sessionId) : undefined

  const session: Session =
    knownSession ??
    (() => {
      const problem = rng.pick(PROBLEM_POOL)
      const startedAt = new Date(Date.now() - rng.int(0, 30) * DAY_MS)
      const activeMs = rng.int(5 * 60_000, 35 * 60_000)
      const endedAt = new Date(startedAt.getTime() + activeMs)
      return {
        sessionId,
        leetcodeUsername: username ?? 'mock-user',
        problemSlug: problem.slug,
        questionId: problem.questionId,
        title: problem.title,
        difficulty: problem.difficulty,
        topicTags: problem.tags,
        language: rng.pick(LANGUAGES),
        startedAt: startedAt.toISOString(),
        endedAt: endedAt.toISOString(),
        activeMs,
        totalEvents: 0,
        createdAt: startedAt.toISOString(),
        updatedAt: endedAt.toISOString(),
      }
    })()

  const startedAt = new Date(session.startedAt)
  const endedAt = new Date(session.endedAt ?? session.startedAt)
  const activeMs = session.activeMs
  const language = session.language

  const enriched = enrichOne(session, session.leetcodeUsername)
  const events: Event[] = []
  let t = startedAt.getTime()
  const step = () => (t += rng.int(15_000, 90_000))

  events.push({ sessionId, leetcodeUsername: session.leetcodeUsername, ts: new Date(t).toISOString(), type: 'session_start', payload: {} })
  events.push({
    sessionId,
    leetcodeUsername: session.leetcodeUsername,
    ts: new Date(step()).toISOString(),
    type: 'question_meta',
    payload: {
      difficulty: session.difficulty ?? 'Medium',
      questionId: session.questionId,
      title: session.title,
      titleSlug: session.problemSlug,
      topicTags: session.topicTags,
    },
  })

  const snapshotCount = enriched.editSnapshotCount
  for (let i = 0; i < snapshotCount; i++) {
    events.push({
      sessionId,
      leetcodeUsername: session.leetcodeUsername,
      ts: new Date(step()).toISOString(),
      type: 'edit_snapshot',
      payload: {
        code: `// snapshot ${i + 1}`,
        length: rng.int(50, 800),
        lineCount: rng.int(3, 40),
        linesAdded: rng.int(0, 10),
        linesRemoved: rng.int(0, 5),
        language,
      },
    })
  }

  if (enriched.pasteEvent.occurred) {
    events.push({
      sessionId,
      leetcodeUsername: session.leetcodeUsername,
      ts: new Date(step()).toISOString(),
      type: 'paste',
      payload: {
        pastedLength: enriched.pasteEvent.pastedLines * 30,
        pastedLines: enriched.pasteEvent.pastedLines,
        pctOfCurrentCode: enriched.pasteEvent.pctOfCode,
      },
    })
  }

  for (let i = 0; i < enriched.runs; i++) {
    events.push({
      sessionId,
      leetcodeUsername: session.leetcodeUsername,
      ts: new Date(step()).toISOString(),
      type: 'run_verdict',
      payload: {
        statusMsg: i === enriched.runs - 1 && enriched.verdict === 'Accepted' ? 'Accepted' : rng.pick(['Wrong Answer', 'Runtime Error']),
        totalCorrect: rng.int(0, 50),
        totalTestcases: 50,
        isRun: true,
        lastTestcase: '[1,2,3]',
        codeOutput: '[]',
        expectedOutput: '[]',
      },
    })
  }

  for (let i = 0; i < enriched.submits; i++) {
    const isFinal = i === enriched.submits - 1
    const statusMsg = isFinal ? enriched.verdict : ERROR_TYPE_TO_VERDICT[enriched.errorType ?? 'WA']
    events.push({
      sessionId,
      leetcodeUsername: session.leetcodeUsername,
      ts: new Date(step()).toISOString(),
      type: 'submit_verdict',
      payload: {
        statusMsg,
        runtime: `${rng.int(40, 400)} ms`,
        memory: `${rng.float(40, 80).toFixed(1)} MB`,
        totalCorrect: isFinal && enriched.verdict === 'Accepted' ? 50 : rng.int(0, 49),
        totalTestcases: 50,
        isRun: false,
        submissionId: `${rng.int(1_000_000_000, 1_999_999_999)}`,
      },
    })
  }

  if (rng.bool(0.3)) {
    events.push({ sessionId, leetcodeUsername: session.leetcodeUsername, ts: new Date(step()).toISOString(), type: 'tab_blur', payload: {} })
    events.push({ sessionId, leetcodeUsername: session.leetcodeUsername, ts: new Date(step()).toISOString(), type: 'tab_focus', payload: {} })
  }

  events.push({
    sessionId,
    leetcodeUsername: session.leetcodeUsername,
    ts: new Date(endedAt.getTime()).toISOString(),
    type: 'session_end',
    payload: { activeMs },
  })

  session.totalEvents = events.length

  return { session, events }
}

/** Deterministic pool of usernames backing the mocked leaderboard. */
export function mockUsernames(count = 25): string[] {
  const adjectives = ['swift', 'quiet', 'bold', 'sharp', 'calm', 'brisk', 'keen', 'lucid', 'stout', 'vivid']
  const nouns = ['otter', 'falcon', 'cipher', 'maple', 'ember', 'quartz', 'harbor', 'summit', 'orbit', 'lantern']
  const rng = createRng('leaderboard:usernames')
  const names = new Set<string>()
  while (names.size < count) {
    names.add(`${rng.pick(adjectives)}_${rng.pick(nouns)}${rng.int(1, 99)}`)
  }
  return Array.from(names)
}

function average(nums: number[]): number {
  if (nums.length === 0) return 0
  return nums.reduce((a, b) => a + b, 0) / nums.length
}
