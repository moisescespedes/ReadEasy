// Thin wrapper around fetch for talking to the Flask API.
// Paths are relative ("/health" -> "/api/health"); Vite proxies them in dev.
//
// Auth uses HttpOnly JWT cookies set by Flask, so this file never sees the
// token itself. It only has to:
//   1. echo the readable csrf_* cookie in an X-CSRF-TOKEN header on writes, and
//   2. on a 401, refresh the access token once and retry the request.

const BASE_URL = '/api'
const UNSAFE_METHODS = ['POST', 'PUT', 'PATCH', 'DELETE']

// Requests that must never trigger an automatic refresh-and-retry.
const NO_REFRESH = ['/auth/login', '/auth/register', '/auth/refresh', '/auth/logout']

export class ApiError extends Error {
  constructor(status, data) {
    super(data?.error || `Request failed (${status})`)
    this.status = status
    this.data = data
    // Per-field messages from the server, e.g. { email: "..." }.
    this.fieldErrors = data?.errors || {}
  }
}

function readCookie(name) {
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`))
  return match ? decodeURIComponent(match[1]) : null
}

async function send(path, options) {
  const method = (options.method || 'GET').toUpperCase()
  // File uploads (FormData) need the browser to set the multipart Content-Type itself.
  const isForm = options.body instanceof FormData
  const headers = { ...(isForm ? {} : { 'Content-Type': 'application/json' }), ...options.headers }

  if (UNSAFE_METHODS.includes(method)) {
    const csrfCookie = path === '/auth/refresh' ? 'csrf_refresh_token' : 'csrf_access_token'
    const csrf = readCookie(csrfCookie)
    if (csrf) headers['X-CSRF-TOKEN'] = csrf
  }

  return fetch(`${BASE_URL}${path}`, {
    ...options,
    method,
    headers,
    credentials: 'same-origin',
  })
}

// Share one in-flight refresh between parallel requests that all hit a 401.
let refreshPromise = null
function refreshSession() {
  if (!refreshPromise) {
    refreshPromise = send('/auth/refresh', { method: 'POST' })
      .then((res) => res.ok)
      .catch(() => false)
      .finally(() => { refreshPromise = null })
  }
  return refreshPromise
}

async function request(path, options = {}) {
  let res = await send(path, options)

  if (res.status === 401 && !NO_REFRESH.includes(path) && (await refreshSession())) {
    res = await send(path, options)
  }

  const data = await res.json().catch(() => null)
  if (!res.ok) throw new ApiError(res.status, data)
  return data
}

export const api = {
  get: (path) => request(path),
  post: (path, body) => request(path, { method: 'POST', body: JSON.stringify(body ?? {}) }),
  put: (path, body) => request(path, { method: 'PUT', body: JSON.stringify(body ?? {}) }),
  patch: (path, body) => request(path, { method: 'PATCH', body: JSON.stringify(body ?? {}) }),
  delete: (path) => request(path, { method: 'DELETE' }),
  /** Send a FormData body (file uploads). */
  upload: (path, formData, method = 'PUT') => request(path, { method, body: formData }),
}
