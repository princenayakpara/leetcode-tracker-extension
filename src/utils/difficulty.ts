import type { Difficulty } from '../api/types'

export const DIFFICULTY_ORDER: Difficulty[] = ['Easy', 'Medium', 'Hard']

/** Hex values — must stay in sync with components/charts/chartTheme.ts
 *  (DIFFICULTY_CHART_COLORS) and the --color-difficulty-* tokens in src/index.css. */
export const DIFFICULTY_COLORS: Record<Difficulty, string> = {
  Easy: '#2cbb5d',
  Medium: '#ffc01e',
  Hard: '#ff4d73',
}

export const DIFFICULTY_BADGE_CLASSES: Record<Difficulty, string> = {
  Easy: 'bg-difficulty-easy/15 text-difficulty-easy',
  Medium: 'bg-difficulty-medium/15 text-difficulty-medium',
  Hard: 'bg-difficulty-hard/15 text-difficulty-hard',
}
