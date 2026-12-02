// Google Identity Services (the current "Sign in with Google" library).
// Loaded on demand by the sign-in button, so signed-in pages never download it.

export const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID

const SCRIPT_SRC = 'https://accounts.google.com/gsi/client'
let scriptPromise = null

/** Resolve with `window.google.accounts.id` once the library has loaded. */
export function loadGoogleIdentity() {
  if (window.google?.accounts?.id) return Promise.resolve(window.google.accounts.id)
  if (!scriptPromise) {
    scriptPromise = new Promise((resolve, reject) => {
      const script = document.createElement('script')
      script.src = SCRIPT_SRC
      script.async = true
      script.onload = () =>
        window.google?.accounts?.id ? resolve(window.google.accounts.id) : reject(new Error('Google sign-in unavailable'))
      script.onerror = () => {
        scriptPromise = null // allow a retry on the next mount
        reject(new Error('Could not load Google sign-in'))
      }
      document.head.appendChild(script)
    })
  }
  return scriptPromise
}
