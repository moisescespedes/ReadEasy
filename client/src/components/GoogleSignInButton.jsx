import { useEffect, useRef, useState } from 'react'
import { GOOGLE_CLIENT_ID, loadGoogleIdentity } from '../auth/google'

/**
 * Google's official "Sign in with Google" button.
 * Calls onCredential(idToken) after the user picks their Google account.
 *
 * @param {'signin_with' | 'signup_with' | 'continue_with'} text - button wording
 */
export default function GoogleSignInButton({ onCredential, text = 'continue_with' }) {
  const containerRef = useRef(null)
  const callbackRef = useRef(onCredential)
  const [failed, setFailed] = useState(false)

  // Keep the latest callback without re-initializing Google.
  useEffect(() => { callbackRef.current = onCredential }, [onCredential])

  useEffect(() => {
    if (!GOOGLE_CLIENT_ID) return
    let cancelled = false

    loadGoogleIdentity()
      .then((gis) => {
        if (cancelled || !containerRef.current) return
        gis.initialize({
          client_id: GOOGLE_CLIENT_ID,
          callback: (response) => callbackRef.current(response.credential),
          ux_mode: 'popup',
        })
        containerRef.current.innerHTML = ''
        gis.renderButton(containerRef.current, {
          type: 'standard',
          theme: 'outline',
          size: 'large',
          shape: 'rectangular',
          text,
          logo_alignment: 'center',
          // Google's button needs a pixel width (max 400).
          width: Math.min(400, Math.round(containerRef.current.offsetWidth || 376)),
        })
      })
      .catch(() => { if (!cancelled) setFailed(true) })

    return () => { cancelled = true }
  }, [text])

  if (!GOOGLE_CLIENT_ID) return null // not configured: hide rather than show a broken button
  if (failed) return <p className="google-btn__error">Google sign-in is unavailable right now.</p>
  return <div ref={containerRef} className="google-btn" />
}
