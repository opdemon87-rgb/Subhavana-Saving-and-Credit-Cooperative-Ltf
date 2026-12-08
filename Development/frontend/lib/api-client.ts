export class ApiError extends Error {
  issues?: Record<string, string[]>

  constructor(message: string, issues?: Record<string, string[]>) {
    super(message)
    this.name = 'ApiError'
    this.issues = issues
  }
}

async function request<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, {
    cache: 'no-store',
    ...init,
    headers: {
      ...(init?.body ? { 'Content-Type': 'application/json' } : {}),
      ...init?.headers,
    },
  })

  const result: unknown = await response.json().catch(() => null)
  if (!response.ok) {
    const payload =
      typeof result === 'object' && result !== null
        ? (result as { error?: unknown; issues?: unknown })
        : {}
    const issues =
      typeof payload.issues === 'object' && payload.issues !== null
        ? Object.fromEntries(
            Object.entries(payload.issues).filter(
              (entry): entry is [string, string[]] => Array.isArray(entry[1]),
            ),
          )
        : undefined
    throw new ApiError(
      typeof payload.error === 'string' ? payload.error : 'Request failed',
      issues,
    )
  }

  if (
    typeof result !== 'object' ||
    result === null ||
    !('data' in result)
  ) {
    throw new ApiError('The server returned an invalid response')
  }
  return (result as { data: T }).data
}

export function apiGet<T>(url: string) {
  return request<T>(url)
}

export function apiPost<T = unknown>(url: string, data?: unknown) {
  return request<T>(url, {
    method: 'POST',
    body: data === undefined ? undefined : JSON.stringify(data),
  })
}

export function apiPatch<T = unknown>(url: string, data: unknown) {
  return request<T>(url, {
    method: 'PATCH',
    body: JSON.stringify(data),
  })
}
