import { Navigate, Outlet, useLocation } from 'react-router'
import { useAuth } from './AuthContext'

export function RequireAuth() {
  const { status, loggedOut } = useAuth()
  const location = useLocation()

  if (status === 'loading') return null // avoid flashing the wrong page
  if (status === 'anonymous') {
    return <Navigate to="/login" replace state={loggedOut ? undefined : { from: location }} />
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
