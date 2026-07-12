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

export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  let res: Response
  try {
    res = await fetch(`${API_BASE}${path}`, init)
  } catch (err) {
    throw new NetworkUnreachableError(err)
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
