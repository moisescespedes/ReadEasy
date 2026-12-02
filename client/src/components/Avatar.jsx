import './Avatar.css'

// Logo spine colors with a readable text color for each.
const COLORS = [
  { bg: 'var(--spine-red)', fg: '#fff' },
  { bg: 'var(--spine-yellow)', fg: 'var(--spine-navy)' },
  { bg: 'var(--spine-green)', fg: 'var(--spine-navy)' },
  { bg: 'var(--spine-slate)', fg: '#fff' },
]

/** "Moises Cespedes" -> "MC", "Prince" -> "P". */
function initials(name = '') {
  const words = name.trim().split(/\s+/).filter(Boolean)
  if (words.length === 0) return '?'
  const first = words[0][0]
  const last = words.length > 1 ? words[words.length - 1][0] : ''
  return (first + last).toUpperCase()
}

/** Same name always gets the same color. */
function colorFor(name = '') {
  let hash = 0
  for (const ch of name) hash = (hash * 31 + ch.codePointAt(0)) >>> 0
  return COLORS[hash % COLORS.length]
}

/**
 * Circular profile picture, falling back to initials on a brand color.
 * `src` overrides the user's saved picture (used for previews).
 */
export default function Avatar({ user, size = 40, src, className = '' }) {
  const image = src ?? user?.avatar_url
  const name = user?.name || ''
  const style = { width: size, height: size, fontSize: Math.round(size * 0.4) }

  if (image) {
    return (
      <img
        src={image}
        alt={name ? `${name}'s profile picture` : 'Profile picture'}
        className={`avatar-circle ${className}`}
        style={style}
      />
    )
  }

  const { bg, fg } = colorFor(name)
  return (
    <span
      className={`avatar-circle avatar-circle--initials ${className}`}
      style={{ ...style, background: bg, color: fg }}
      role="img"
      aria-label={name || 'Profile'}
    >
      {initials(name)}
    </span>
  )
}
