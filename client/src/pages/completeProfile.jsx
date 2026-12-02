import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router'
import { useAuth } from '../auth/AuthContext'
import { MIN_AGE, latestAllowedBirthday, nameError, toISODate } from '../auth/validation'
import { Field } from '../components/FormField'

// Second step of signing up with Google: Google doesn't share birthdays.
function CompleteProfile() {
  const { googleSignIn } = useAuth()
  const { state } = useLocation()

  const [name, setName] = useState(state?.profile?.name || '')
  const [birthday, setBirthday] = useState('')
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  // Opened directly (or after a refresh): the Google token isn't kept, start over.
  if (!state?.credential) return <Navigate to="/register" replace />

  function validate() {
    const e = {}
    const nameErr = nameError(name)
    if (nameErr) e.name = nameErr
    if (!birthday) e.birthday = 'Birthday is required.'
    else if (birthday > toISODate(new Date())) e.birthday = "Birthday can't be in the future."
    else if (birthday > latestAllowedBirthday()) e.birthday = `You must be at least ${MIN_AGE} to join ReadEasy.`
    return e
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setFormError('')
    const clientErrors = validate()
    setErrors(clientErrors)
    if (Object.keys(clientErrors).length) return

    setSubmitting(true)
    try {
      // On success the user is signed in and the route guard redirects to /.
      await googleSignIn({ credential: state.credential, name: name.trim(), birthday })
    } catch (err) {
      if (Object.keys(err.fieldErrors || {}).length) setErrors(err.fieldErrors)
      else if (err.status === 401) setFormError('Your Google sign-in expired. Please start again.')
      else setFormError(err.status ? err.message : 'Could not reach ReadEasy. Please try again.')
      setSubmitting(false)
    }
  }

  return (
    <>
      <h1>Almost there</h1>
      <p className="auth-subtitle">
        Signing up as <strong>{state.profile?.email}</strong>. Add your birthday to finish.
      </p>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        {formError && (
          <div className="form-error" role="alert">
            {formError} <Link to="/register">Back to sign up</Link>
          </div>
        )}

        <Field id="name" label="Full name" error={errors.name}>
          {(a) => (
            <input {...a} type="text" autoComplete="name" maxLength={100} value={name}
              onChange={(e) => setName(e.target.value)} />
          )}
        </Field>

        <Field id="birthday" label="Birthday" error={errors.birthday} hint={`You must be ${MIN_AGE} or older.`}>
          {(a) => (
            <input {...a} type="date" autoComplete="bday" max={latestAllowedBirthday()} value={birthday}
              onChange={(e) => setBirthday(e.target.value)} />
          )}
        </Field>

        <button type="submit" className="btn btn--primary" disabled={submitting}>
          {submitting ? 'Creating account…' : 'Create account'}
        </button>
      </form>

      <p className="auth-switch">
        Not you? <Link to="/register">Use a different account</Link>
      </p>
    </>
  )
}

export default CompleteProfile
