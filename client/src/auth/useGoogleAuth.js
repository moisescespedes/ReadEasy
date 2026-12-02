import { useCallback, useState } from 'react'
import { useNavigate } from 'react-router'
import { useAuth } from './AuthContext'

/**
 * Shared handler for the Google button on /login and /register.
 * Existing accounts are signed in (the route guard then redirects to /);
 * new accounts go to /complete-profile to add a birthday.
 */
export function useGoogleAuth() {
  const { googleSignIn } = useAuth()
  const navigate = useNavigate()
  const [googleError, setGoogleError] = useState('')

  const handleCredential = useCallback(async (credential) => {
    setGoogleError('')
    try {
      const data = await googleSignIn({ credential })
      if (data.status === 'needs_profile') {
        // Keep the token in memory only (router state), never in the URL.
        navigate('/complete-profile', { state: { credential, profile: data.profile } })
      }
    } catch (err) {
      setGoogleError(err.status ? err.message : 'Could not reach ReadEasy. Please try again.')
    }
  }, [googleSignIn, navigate])

  return { handleCredential, googleError }
}
