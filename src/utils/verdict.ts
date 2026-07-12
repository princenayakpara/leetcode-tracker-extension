import type { ErrorType, Verdict } from '../api/types'

export const VERDICT_OPTIONS: Verdict[] = ['Accepted', 'Wrong Answer', 'TLE', 'RE', 'CE']

export const ERROR_TYPE_OPTIONS: ErrorType[] = ['WA', 'TLE', 'RE', 'CE']

export const VERDICT_BADGE_CLASSES: Record<Verdict, string> = {
  Accepted: 'bg-difficulty-easy/15 text-difficulty-easy',
  'Wrong Answer': 'bg-wa/15 text-wa',
  TLE: 'bg-tle/15 text-tle',
  RE: 'bg-re/15 text-re',
  CE: 'bg-ce/15 text-ce',
}

/** Hex values — must stay in sync with components/charts/chartTheme.ts (ERROR_TYPE_CHART_COLORS). */
export const ERROR_TYPE_COLORS: Record<ErrorType, string> = {
  WA: '#ff6b6b',
  TLE: '#ff9f5a',
  RE: '#ff8fb3',
  CE: '#a78bfa',
}
