// Color tokens for Recharts (which needs raw hex, not Tailwind classes). Sourced from
// the dataviz skill's validated reference palette (light mode only — this app has no
// dark mode). Kept in sync BY HAND with the --color-difficulty-* tokens in src/index.css,
// which exist for non-chart UI (badges, table cells) that CAN consume Tailwind classes.
// If they ever drift, this file is canonical.

import type { Difficulty, ErrorType, Verdict } from '../../api/types'

export const CHART_SURFACE = '#fcfcfb'
export const CHART_INK_PRIMARY = '#0b0b0b'
export const CHART_INK_SECONDARY = '#52514e'
export const CHART_INK_MUTED = '#898781'
export const CHART_GRIDLINE = '#e1e0d9'
export const CHART_BASELINE = '#c3c2b7'

// Difficulty maps naturally onto the palette's reserved status roles
// (good/warning/critical) — Easy/Medium/Hard read as a severity ladder, not an
// arbitrary categorical set.
export const DIFFICULTY_CHART_COLORS: Record<Difficulty, string> = {
  Easy: '#0ca30c', // status: good
  Medium: '#fab219', // status: warning
  Hard: '#d03b3b', // status: critical
}

// Accepted reuses the "good" status color; the 4 failure verdicts are a genuine
// categorical (identity, not severity) set, assigned fixed categorical slots.
export const VERDICT_CHART_COLORS: Record<Verdict, string> = {
  Accepted: '#0ca30c',
  'Wrong Answer': '#e34948', // categorical slot 6 (red)
  TLE: '#eb6834', // categorical slot 8 (orange)
  RE: '#e87ba4', // categorical slot 7 (magenta) — sub-3:1 contrast, mitigated with direct labels
  CE: '#4a3aa7', // categorical slot 5 (violet)
}

export const ERROR_TYPE_CHART_COLORS: Record<ErrorType, string> = {
  WA: VERDICT_CHART_COLORS['Wrong Answer'],
  TLE: VERDICT_CHART_COLORS.TLE,
  RE: VERDICT_CHART_COLORS.RE,
  CE: VERDICT_CHART_COLORS.CE,
}

// Sequential single-hue (blue) ramp, for magnitude/ordinal encodings (activity heatmap,
// paste-size buckets). Per the skill's ordinal-ramp rule, the step nearest the surface
// must still clear 2:1 contrast on light — step 300 is comfortably inside that floor.
export const SEQUENTIAL_BLUE = {
  step150: '#b7d3f6',
  step300: '#6da7ec',
  step450: '#2a78d6',
  step600: '#184f95',
}

/** Ordered light->dark, for a 3-bucket ordinal encoding (paste size <10/10-50/>50 lines). */
export const PASTE_BUCKET_COLORS = [SEQUENTIAL_BLUE.step300, SEQUENTIAL_BLUE.step450, SEQUENTIAL_BLUE.step600]

// Paste-occurred is framed as a status pair: independence (no paste) is "good",
// a paste event is a "warning" signal (lower independence score) — not a neutral
// categorical choice.
export const PASTE_STATUS_COLORS = {
  noPaste: '#0ca30c',
  paste: '#fab219',
}

export const PROCESS_SCORE_LINE_COLOR = SEQUENTIAL_BLUE.step450
