import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../auth/AuthContext'
import {
  MIN_AGE,
  PASSWORD_MIN_LENGTH,
  latestAllowedBirthday,
  passwordChecks,
  validateRegistration,
} from '../auth/validation'
import { Field, PasswordInput } from '../components/FormField'
import GoogleSignInButton from '../components/GoogleSignInButton'
import { useGoogleAuth } from '../auth/useGoogleAuth'

const EMPTY = { name: '', email: '', password: '', confirmPassword: '', birthday: '' }

function Register() {
  const { register } = useAuth()
  const { handleCredential, googleError } = useGoogleAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [formError, setFormError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const checks = passwordChecks(form.password)

  function update(field) {
    return (e) => {
      const next = { ...form, [field]: e.target.value }
      setForm(next)
      // Once a field has shown an error, re-check it live so it clears as soon as it's fixed.
      if (errors[field]) {
        setErrors((prev) => ({ ...prev, [field]: validateRegistration(next)[field] }))
      }
    }
  }

  async function handleSubmit(e) {
    e.preventDefault()
    setFormError('')

    const clientErrors = validateRegistration(form)
    setErrors(clientErrors)
    if (Object.keys(clientErrors).length) return

    setSubmitting(true)
    try {
      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        password: form.password,
        birthday: form.birthday,
      })
      navigate('/', { replace: true })
    } catch (err) {
      if (Object.keys(err.fieldErrors || {}).length) setErrors(err.fieldErrors)
      else setFormError(err.status ? err.message : 'Could not reach ReadEasy. Please try again.')
      setSubmitting(false)
    }
  }

  return (
    <>
      <h1>Create your account</h1>
      <p className="auth-subtitle">Start your shelf and see what others are reading.</p>

      <GoogleSignInButton onCredential={handleCredential} text="signup_with" />
      {googleError && <div className="form-error google-error" role="alert">{googleError}</div>}
      <div className="auth-divider"><span>or</span></div>

      <form className="auth-form" onSubmit={handleSubmit} noValidate>
        {formError && <div className="form-error" role="alert">{formError}</div>}

        <Field id="name" label="Full name" error={errors.name}>
          {(a) => (
            <input {...a} type="text" autoComplete="name" maxLength={100} value={form.name} onChange={update('name')} />
          )}
        </Field>

        <Field id="email" label="Email" error={errors.email}>
          {(a) => (
            <input {...a} type="email" autoComplete="email" value={form.email} onChange={update('email')} />
          )}
        </Field>

        <Field
          id="password"
          label="Password"
          error={errors.password}
          hint={
            <ul className="password-rules">
              <li className={checks.length ? 'met' : ''}>{PASSWORD_MIN_LENGTH}+ characters</li>
              <li className={checks.letter ? 'met' : ''}>a letter</li>
              <li className={checks.number ? 'met' : ''}>a number</li>
            </ul>
          }
        >
          {(a) => (
            <PasswordInput {...a} autoComplete="new-password" value={form.password} onChange={update('password')} />
          )}
        </Field>

        <Field id="confirmPassword" label="Confirm password" error={errors.confirmPassword}>
          {(a) => (
            <PasswordInput {...a} autoComplete="new-password" value={form.confirmPassword} onChange={update('confirmPassword')} />
          )}
        </Field>

        <Field id="birthday" label="Birthday" error={errors.birthday} hint={`You must be ${MIN_AGE} or older.`}>
          {(a) => (
            <input
              {...a}
              type="date"
              autoComplete="bday"
              max={latestAllowedBirthday()}
              value={form.birthday}
              onChange={update('birthday')}
            />
          )}
        </Field>

        <button type="submit" className="btn btn--primary" disabled={submitting}>
          {submitting ? 'Creating account…' : 'Create account'}
        </button>
      </form>

      <p className="auth-switch">
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </>
  )
}

export default Register
