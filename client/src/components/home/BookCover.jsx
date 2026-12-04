import './BookCover.css'

const SPINE_COLORS = [
  'var(--spine-red)',
  'var(--spine-navy)',
  'var(--spine-slate)',
  'var(--spine-green)',
  'var(--spine-yellow)',
]
const DARK_TEXT = new Set(['var(--spine-green)', 'var(--spine-yellow)'])

/** Same book always gets the same fallback color. */
function colorFor(id = 0) {
  return SPINE_COLORS[Math.abs(id) % SPINE_COLORS.length]
}

/** Book cover image, or a generated cover in a brand color when there's no image. */
export default function BookCover({ book, width = 64 }) {
  const style = { width, height: Math.round(width * 1.5) }

  if (book.cover_url) {
    return <img className="book-cover" src={book.cover_url} alt={`Cover of ${book.title}`} style={style} loading="lazy" />
  }

  const bg = colorFor(book.id)
  return (
    <div
      className="book-cover book-cover--generated"
      style={{ ...style, background: bg, color: DARK_TEXT.has(bg) ? 'var(--spine-navy)' : '#fff' }}
      role="img"
      aria-label={`Cover of ${book.title}`}
    >
      <span className="book-cover__title">{book.title}</span>
    </div>
  )
}
