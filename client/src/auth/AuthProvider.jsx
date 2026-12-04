import { useCallback, useEffect, useMemo, useState } from 'react'
import { api } from '../api/client'
import { AuthContext } from './AuthContext'

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [status, setStatus] = useState('loading')
  const [loggedOut, setLoggedOut] = useState(false)

  const signIn = (u) => { setUser(u); setStatus('authenticated'); setLoggedOut(false) }
  const signOut = () => { setUser(null); setStatus('anonymous') }

  // On page load, ask the server who (if anyone) the cookies belong to.
  useEffect(() => {
    api.get('/auth/me')
      .then((data) => signIn(data.user))
      .catch(() => signOut())
  }, [])

  const register = useCallback(async (fields) => {
    const data = await api.post('/auth/register', fields)
    signIn(data.user)
    return data.user
  }, [])

  const login = useCallback(async (fields) => {
    const data = await api.post('/auth/login', fields)
    signIn(data.user)
    return data.user
  }, [])

  const googleSignIn = useCallback(async (fields) => {
    const data = await api.post('/auth/google', fields)
    if (data.user) signIn(data.user)
    return data
  }, [])

  const logout = useCallback(async () => {
    try {
      await api.post('/auth/logout')
    } finally {
      setLoggedOut(true)
      signOut()
    }
  }, [])

  const updateUser = useCallback((u) => setUser(u), [])

  const value = useMemo(
    () => ({ user, status, loggedOut, register, login, googleSignIn, logout, updateUser }),
    [user, status, loggedOut, register, login, googleSignIn, logout, updateUser],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
