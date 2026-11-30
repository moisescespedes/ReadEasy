import { useState } from 'react'

/** Label + input + inline error, wired up for screen readers. */
export function Field({ id, label, error, hint, children }) {
  const describedBy = [error && `${id}-error`, hint && `${id}-hint`].filter(Boolean).join(' ')
  return (
    <div className={`field${error ? ' field--error' : ''}`}>
      <label htmlFor={id}>{label}</label>
      {children({ id, 'aria-invalid': Boolean(error), 'aria-describedby': describedBy || undefined })}
      {hint && <div id={`${id}-hint`} className="field__hint">{hint}</div>}
      {error && <p id={`${id}-error`} className="field__error">{error}</p>}
    </div>
  )
}

/** Password input with a show/hide toggle. */
export function PasswordInput(props) {
  const [visible, setVisible] = useState(false)
  return (
    <div className="password-wrap">
      <input {...props} type={visible ? 'text' : 'password'} />
      <button
        type="button"
        className="password-toggle"
        onClick={() => setVisible((v) => !v)}
        aria-label={visible ? 'Hide password' : 'Show password'}
      >
        {visible ? 'Hide' : 'Show'}
      </button>
    </div>
  )
}
