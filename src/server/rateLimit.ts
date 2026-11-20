import 'server-only'
import { MINUTE_MS } from '@/lib/time'

const REQUESTS_PER_WINDOW = 20
const WINDOW_MINUTES = 10
const WINDOW_MS = WINDOW_MINUTES * MINUTE_MS
// a long running instance should not keep every visitor forever
const MAX_TRACKED_CLIENTS = 1000

const requestTimesByClient = new Map<string, number[]>()

// per server instance only, enough to stop one visitor from burning the api credits in a loop
export function isRequestAllowed(clientId: string) {
  const now = Date.now()
  if (requestTimesByClient.size > MAX_TRACKED_CLIENTS) requestTimesByClient.clear()
  const recentTimes = (requestTimesByClient.get(clientId) ?? []).filter((time) => now - time < WINDOW_MS)
  if (recentTimes.length >= REQUESTS_PER_WINDOW) {
    requestTimesByClient.set(clientId, recentTimes)
    return false
  }
  requestTimesByClient.set(clientId, [...recentTimes, now])
  return true
}

export function readClientId(request: Request) {
  const forwardedFor = request.headers.get('x-forwarded-for')
  return forwardedFor?.split(',')[0]?.trim() || 'unknown'
}
