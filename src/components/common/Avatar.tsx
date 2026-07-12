// Deterministic initials avatar — no real avatar image source exists (no auth).

const AVATAR_COLORS = ['#2a78d6', '#1baf7a', '#eda100', '#4a3aa7', '#e34948', '#eb6834']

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
