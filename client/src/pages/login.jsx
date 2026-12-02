import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router'
import { useAuth } from '../auth/AuthContext'
import { Field, PasswordInput } from '../components/FormField'
import GoogleSignInButton from '../components/GoogleSignInButton'
import { useGoogleAuth } from '../auth/useGoogleAuth'

function Login() {
  const { login } = useAuth()
  const { handleCredential, googleError } = useGoogleAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.value })

  async function handleSubmit(e) {
    e.preventDefault()
    if (!form.email.trim() || !form.password) {
      setError('Enter your email and password.')
      return
    }

    setError('')
    setSubmitting(true)
    try {
      await login({ email: form.email.trim(), password: form.password })
      // Send them back to the page they were trying to open, if any.
      navigate(location.state?.from?.pathname || '/', { replace: true })
    } catch (err) {
      setError(err.status ? err.message : 'Could not reach ReadEasy. Please try again.')
      setSubmitting(false)
    }
  }

  return (
    <>
      <h1>Welcome back</h1>
      <p className="auth-subtitle">Log in to pick up where you left off.</p>

      <GoogleSignInButton onCredential={handleCredential} text="signin_with" />
      {googleError && <div className="form-error google-error" role="alert">{googleError}</div>}
      <div className="auth-divider"><span>or</span></div>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        {error && <div className="form-error" role="alert">{error}</div>}

        <Field id="email" label="Email">
          {(a) => (
            <input {...a} type="email" autoComplete="email" value={form.email} onChange={update('email')} />
          )}
        </Field>

        <Field id="password" label="Password">
          {(a) => (
            <PasswordInput {...a} autoComplete="current-password" value={form.password} onChange={update('password')} />
          )}
        </Field>

        <button type="submit" className="btn btn--primary" disabled={submitting}>
          {submitting ? 'Logging in…' : 'Log in'}
        </button>
      </form>

      <p className="auth-switch">
        New to ReadEasy? <Link to="/register">Create an account</Link>
      </p>
    </>
  )
}

export default Login
