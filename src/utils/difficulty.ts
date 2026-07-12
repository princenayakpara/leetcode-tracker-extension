import type { Difficulty } from '../api/types'

export const DIFFICULTY_ORDER: Difficulty[] = ['Easy', 'Medium', 'Hard']

/** Hex values — must stay in sync with components/charts/chartTheme.ts
 *  (DIFFICULTY_CHART_COLORS) and the --color-difficulty-* tokens in src/index.css. */
export const DIFFICULTY_COLORS: Record<Difficulty, string> = {
  Easy: '#0ca30c',
  Medium: '#fab219',
  Hard: '#d03b3b',
}

export const DIFFICULTY_BADGE_CLASSES: Record<Difficulty, string> = {
  Easy: 'bg-green-100 text-green-800',
  Medium: 'bg-amber-100 text-amber-800',
  Hard: 'bg-red-100 text-red-800',
}
