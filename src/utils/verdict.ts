import type { ErrorType, Verdict } from '../api/types'

export const VERDICT_OPTIONS: Verdict[] = ['Accepted', 'Wrong Answer', 'TLE', 'RE', 'CE']

export const ERROR_TYPE_OPTIONS: ErrorType[] = ['WA', 'TLE', 'RE', 'CE']

export const VERDICT_BADGE_CLASSES: Record<Verdict, string> = {
  Accepted: 'bg-green-100 text-green-800',
  'Wrong Answer': 'bg-red-100 text-red-800',
  TLE: 'bg-orange-100 text-orange-800',
  RE: 'bg-pink-100 text-pink-800',
  CE: 'bg-violet-100 text-violet-800',
}

/** Hex values — must stay in sync with components/charts/chartTheme.ts (ERROR_TYPE_CHART_COLORS). */
export const ERROR_TYPE_COLORS: Record<ErrorType, string> = {
  WA: '#e34948',
  TLE: '#eb6834',
  RE: '#e87ba4',
  CE: '#4a3aa7',
}
