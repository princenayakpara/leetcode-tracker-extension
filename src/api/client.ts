const API_BASE = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3001'

/** A response was received but signaled failure (4xx/5xx) — a real, non-recoverable error. */
export class HttpError extends Error {
  status: number
  constructor(status: number, message: string) {
    super(message)
    this.name = 'HttpError'
    this.status = status
  }
}

/** fetch() itself rejected — no response at all (backend not running / offline). */
export class NetworkUnreachableError extends Error {
  constructor(cause: unknown) {
    super('Network unreachable')
    this.name = 'NetworkUnreachableError'
    this.cause = cause
  }
}

const FETCH_TIMEOUT_MS = 8_000

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const timeoutController = new AbortController()
  const timeoutId = setTimeout(() => timeoutController.abort(), FETCH_TIMEOUT_MS)

  let res: Response
  try {
    res = await fetch(`${API_BASE}${path}`, { ...init, signal: init?.signal ?? timeoutController.signal })
  } catch (err) {
    // A timed-out request aborts the same way a connection failure would — both mean
    // "couldn't reach the backend," so both fall back to mock data via NetworkUnreachableError.
    throw new NetworkUnreachableError(err)
  } finally {
    clearTimeout(timeoutId)
  }

  if (!res.ok) {
    let body: unknown
    try {
      body = await res.json()
    } catch {
      // response wasn't JSON — fine, message falls back below
    }
    let message = `${res.status} ${res.statusText}`
    if (body && typeof body === 'object' && 'error' in body) {
      message = String((body as { error: unknown }).error)
    }
    throw new HttpError(res.status, message)
  }

  return res.json() as Promise<T>
}
