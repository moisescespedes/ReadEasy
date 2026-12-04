import { createContext, useContext } from 'react'

export const AuthContext = createContext(null)

/**
 * Current auth state and actions:
 *   user     - the logged-in user ({ id, name, email, birthday, avatar_url, created_at }) or null
 *   status   - 'loading' | 'authenticated' | 'anonymous'
 *   register({ name, email, password, birthday }), login({ email, password }), logout()
 *   googleSignIn({ credential, name?, birthday? }) - see AuthProvider
 *   updateUser(user) - store an updated user returned by the API (e.g. after a profile edit)
 */
export function  useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
