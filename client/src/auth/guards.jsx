import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from './AuthContext'

/**
 * Only signed-in users get through. New visitors are sent to /register;
 * someone who just logged out is sent to /login.
 */
export function RequireAuth() {
  const { status, loggedOut } = useAuth()
  const location = useLocation()

  if (status === 'loading') return null // avoid flashing the wrong page
  if (status === 'anonymous') {
    const to = loggedOut ? '/login' : '/register'
    return <Navigate to={to} replace state={loggedOut ? undefined : { from: location }} />
  }
  return <Outlet />
}

/** Register/login pages: signed-in users are bounced to the home page. */
export function RedirectIfAuthed() {
  const { status } = useAuth()

  if (status === 'loading') return null
  if (status === 'authenticated') return <Navigate to="/" replace />
  return <Outlet />
}
