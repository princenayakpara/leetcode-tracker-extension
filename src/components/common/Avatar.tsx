// Deterministic initials avatar — no real avatar image source exists (no auth).

// Curated palette: white avatar initials sit on these backgrounds, so every color is
// pre-verified to clear WCAG AA (4.5:1) against #fff — worst case here is #8a6d00 at
// 4.92:1. Deliberately darker/desaturated hues (not the theme's bright accents like
// #ffa116, which only reach ~2.2:1 on white) so any hash bucket is legible. Spread
// around the wheel for visual variety; keep contrast >= 4.5:1 vs white if editing.
const AVATAR_COLORS = [
  '#b5361f', // rust red
  '#a84300', // deep orange
  '#8a6d00', // dark gold
  '#3f7d1f', // forest green
  '#1f7a5a', // teal green
  '#0f7285', // teal
  '#2a6fb0', // blue
  '#4a3aa7', // indigo
  '#7d3ca0', // violet
  '#a12d7a', // magenta
]

function hashString(str: string): number {
  let hash = 5381
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 33) ^ str.charCodeAt(i)
  }
  return hash >>> 0
}

export function Avatar({ username, size = 48 }: { username: string; size?: number }) {
  const initials = username.slice(0, 2).toUpperCase()
  const color = AVATAR_COLORS[hashString(username) % AVATAR_COLORS.length]

  return (
    <div
      className="flex shrink-0 items-center justify-center rounded-full font-semibold text-white"
      style={{ width: size, height: size, backgroundColor: color, fontSize: size * 0.38 }}
      aria-hidden
    >
      {initials}
    </div>
  )
}
