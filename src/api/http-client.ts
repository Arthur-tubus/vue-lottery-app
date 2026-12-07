const BASE_URL = import.meta.env.VITE_API_URL

export class HttpError extends Error {
  readonly status: number

  constructor(status: number, message: string) {
    super(message)
    this.name = 'HttpError'
    this.status = status
  }
}

// Хуки авторизації підключаються пізніше зі стору, тому клієнт не залежить від Pinia
interface AuthHooks {
  getAccessToken: () => string | null
  refreshAccessToken: () => Promise<string | null>
}

type HttpOptions = RequestInit & { auth?: boolean }

let authHooks: AuthHooks | null = null
let refreshing: Promise<string | null> | null = null

export function configureHttpAuth(hooks: AuthHooks): void {
  authHooks = hooks
}

function send(path: string, init: RequestInit, token: string | null): Promise<Response> {
  const headers = new Headers(init.headers)
  if (!headers.has('Content-Type')) headers.set('Content-Type', 'application/json')
  if (token) headers.set('Authorization', `Bearer ${token}`)
  return fetch(`${BASE_URL}${path}`, { ...init, headers })
}

async function readMessage(response: Response): Promise<string> {
  try {
    const data = (await response.json()) as { message?: string }
    return data.message ?? response.statusText
  } catch {
    return response.statusText || `HTTP ${response.status}`
  }
}

export async function http<T>(path: string, options: HttpOptions = {}): Promise<T> {
  const { auth = false, ...init } = options
  let response = await send(path, init, auth ? (authHooks?.getAccessToken() ?? null) : null)

  // interceptor: при 401 оновлюємо токен (один запит на всіх) і повторюємо запит
  if (response.status === 401 && auth && authHooks) {
    refreshing ??= authHooks.refreshAccessToken().finally(() => {
      refreshing = null
    })
    const newToken = await refreshing
    if (newToken) response = await send(path, init, newToken)
  }

  if (!response.ok) throw new HttpError(response.status, await readMessage(response))
  return (await response.json()) as T
}
