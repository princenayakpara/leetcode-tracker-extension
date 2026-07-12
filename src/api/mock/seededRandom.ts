// Deterministic PRNG — mock data must be stable across reloads (and never depend on
// Date.now()/Math.random()), so the same key always produces the same output.

/** djb2 string hash -> 32-bit unsigned int, used as a PRNG seed. */
function hashString(str: string): number {
  let hash = 5381
  for (let i = 0; i < str.length; i++) {
    hash = (hash * 33) ^ str.charCodeAt(i)
  }
  return hash >>> 0
}

/** mulberry32 — small, fast, good-enough-for-mocks PRNG. */
function mulberry32(seed: number): () => number {
  let a = seed
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export interface Rng {
  /** Next float in [0, 1). */
  next(): number
  /** Integer in [min, max] inclusive. */
  int(min: number, max: number): number
  /** Float in [min, max). */
  float(min: number, max: number): number
  /** True with probability `p` (default 0.5). */
  bool(p?: number): boolean
  /** Uniformly pick one element of a non-empty array. */
  pick<T>(items: readonly T[]): T
  /** Weighted pick — weights need not sum to 1. */
  weighted<T>(items: readonly { value: T; weight: number }[]): T
}

/** Creates a PRNG deterministically seeded from `key` (e.g. a sessionId + field name). */
export function createRng(key: string): Rng {
  const rand = mulberry32(hashString(key))
  const next = () => rand()
  return {
    next,
    int: (min, max) => Math.floor(next() * (max - min + 1)) + min,
    float: (min, max) => next() * (max - min) + min,
    bool: (p = 0.5) => next() < p,
    pick: (items) => items[Math.floor(next() * items.length)],
    weighted: (items) => {
      const total = items.reduce((sum, i) => sum + i.weight, 0)
      let r = next() * total
      for (const item of items) {
        r -= item.weight
        if (r <= 0) return item.value
      }
      return items[items.length - 1].value
    },
  }
}
