import type { MeetingSummary } from '../types/meetingSummary'

function processUrl(): string {
  const base = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, '') ?? ''
  return base ? `${base}/process` : '/process'
}

function errorMessageFromBody(data: unknown): string | null {
  if (
    !data ||
    typeof data !== 'object' ||
    !('detail' in data) ||
    data.detail === undefined
  ) {
    return null
  }
  const { detail } = data as { detail: unknown }
  if (typeof detail === 'string') {
    return detail
  }
  if (Array.isArray(detail)) {
    return detail
      .map((item) =>
        item &&
        typeof item === 'object' &&
        'msg' in item &&
        typeof (item as { msg: unknown }).msg === 'string'
          ? (item as { msg: string }).msg
          : JSON.stringify(item),
      )
      .join(' ')
  }
  return null
}

export async function processMeetingNotes(
  notes: string,
): Promise<MeetingSummary> {
  const res = await fetch(processUrl(), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ notes }),
  })

  if (!res.ok) {
    let message = `Request failed (${res.status}).`
    try {
      const data: unknown = await res.json()
      message = errorMessageFromBody(data) ?? message
    } catch {
      /* keep default message */
    }
    throw new Error(message)
  }

  return res.json() as Promise<MeetingSummary>
}
