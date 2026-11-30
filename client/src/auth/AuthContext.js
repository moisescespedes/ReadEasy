import { createContext, useContext } from 'react'

export const AuthContext = createContext(null)

/**
 * Current auth state and actions:
 *   user     - the logged-in user ({ id, email, birthday, created_at }) or null
 *   status   - 'loading' | 'authenticated' | 'anonymous'
 *   register({ email, password, birthday }), login({ email, password }), logout()
 */
export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>')
  return ctx
}
