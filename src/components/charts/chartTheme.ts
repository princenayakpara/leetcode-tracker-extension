// Color tokens for Recharts (which needs raw hex, not Tailwind classes). Sourced from
// the dataviz skill's validated reference palette, retuned for the LeetCode-inspired
// dark theme (this app has no light mode). Kept in sync BY HAND with the
// --color-difficulty-* tokens in src/index.css, which exist for non-chart UI (badges,
// table cells) that CAN consume Tailwind classes. If they ever drift, this file is
// canonical.

import type { Difficulty, ErrorType, Verdict } from '../../api/types'

export const CHART_SURFACE = '#282828'
export const CHART_INK_PRIMARY = '#eeeeee'
export const CHART_INK_SECONDARY = '#b3b3b3'
export const CHART_INK_MUTED = '#a0a0a0'
export const CHART_GRIDLINE = '#454545'
export const CHART_BASELINE = '#4a4a4a'

// Difficulty maps naturally onto the palette's reserved status roles
// (good/warning/critical) — Easy/Medium/Hard read as a severity ladder, not an
// arbitrary categorical set. Values match LeetCode's real difficulty colors.
export const DIFFICULTY_CHART_COLORS: Record<Difficulty, string> = {
  Easy: '#2cbb5d', // status: good
  Medium: '#ffc01e', // status: warning
  Hard: '#ff4d73', // status: critical — brightened from LeetCode's literal #FF375F, see index.css
}

// Accepted reuses the "good" status color; the 4 failure verdicts are a genuine
// categorical (identity, not severity) set, assigned fixed categorical slots —
// brightened from the light-theme originals so they clear contrast on a dark surface.
export const VERDICT_CHART_COLORS: Record<Verdict, string> = {
  Accepted: '#2cbb5d',
  'Wrong Answer': '#ff6b6b', // categorical slot 6 (red)
  TLE: '#ff9f5a', // categorical slot 8 (orange)
  RE: '#ff8fb3', // categorical slot 7 (magenta)
  CE: '#a78bfa', // categorical slot 5 (violet)
}

export const ERROR_TYPE_CHART_COLORS: Record<ErrorType, string> = {
  WA: VERDICT_CHART_COLORS['Wrong Answer'],
  TLE: VERDICT_CHART_COLORS.TLE,
  RE: VERDICT_CHART_COLORS.RE,
  CE: VERDICT_CHART_COLORS.CE,
}

// Sequential single-hue (blue) ramp, for magnitude/ordinal encodings (activity heatmap,
// paste-size buckets). Brightness increases with value — the opposite direction from the
// light-theme ramp — since a dark ramp needs to get brighter, not darker, to read as "more".
export const SEQUENTIAL_BLUE = {
  step150: '#2a3a52',
  step300: '#3d5a8a',
  step450: '#5b8fd6',
  step600: '#8ab4f0',
}

/** Ordered dim->bright, for a 3-bucket ordinal encoding (paste size <10/10-50/>50 lines). */
export const PASTE_BUCKET_COLORS = [SEQUENTIAL_BLUE.step300, SEQUENTIAL_BLUE.step450, SEQUENTIAL_BLUE.step600]

// Paste-occurred is framed as a status pair: independence (no paste) is "good",
// a paste event is a "warning" signal (lower independence score) — not a neutral
// categorical choice. Reuses the difficulty good/warning tokens instead of a separate pair.
export const PASTE_STATUS_COLORS = {
  noPaste: DIFFICULTY_CHART_COLORS.Easy,
  paste: DIFFICULTY_CHART_COLORS.Medium,
}

// Kept blue (not accent orange) so the Process Score trend line doesn't visually collide
// with accent-colored CTAs elsewhere on the same page.
export const PROCESS_SCORE_LINE_COLOR = SEQUENTIAL_BLUE.step600
