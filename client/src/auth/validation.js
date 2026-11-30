// Client-side copies of the rules in server/validation.py, for instant feedback.
// The server re-checks everything and has the final say.

export const MIN_AGE = 13
export const PASSWORD_MIN_LENGTH = 8

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

/** Local date as YYYY-MM-DD (what <input type="date"> uses). */
export function toISODate(d) {
  const pad = (n) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

/** Latest birthday that is still at least MIN_AGE today. */
export function latestAllowedBirthday(today = new Date()) {
  const d = new Date(today)
  d.setFullYear(d.getFullYear() - MIN_AGE)
  return toISODate(d)
}

export function passwordChecks(password = '') {
  return {
    length: password.length >= PASSWORD_MIN_LENGTH,
    letter: /[A-Za-z]/.test(password),
    number: /\d/.test(password),
  }
}

export function validateRegistration({ email, password, confirmPassword, birthday }) {
  const errors = {}

  if (!email.trim()) errors.email = 'Email is required.'
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'Enter a valid email address.'

  const checks = passwordChecks(password)
  if (!password) errors.password = 'Password is required.'
  else if (!checks.length) errors.password = `Password must be at least ${PASSWORD_MIN_LENGTH} characters.`
  else if (!checks.letter || !checks.number) errors.password = 'Password must include at least one letter and one number.'

  if (!confirmPassword) errors.confirmPassword = 'Please confirm your password.'
  else if (confirmPassword !== password) errors.confirmPassword = "Passwords don't match."

  if (!birthday) errors.birthday = 'Birthday is required.'
  else if (birthday > toISODate(new Date())) errors.birthday = "Birthday can't be in the future."
  else if (birthday > latestAllowedBirthday()) errors.birthday = `You must be at least ${MIN_AGE} to join ReadEasy.`

  return errors
}
