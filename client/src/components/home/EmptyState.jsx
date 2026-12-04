import './EmptyState.css'

/**
 * Friendly placeholder for a list with nothing in it yet.
 * The art is a small stack of book spines in the logo colors.
 */
export default function EmptyState({ title, message, action, compact = false }) {
  return (
    <div className={`empty-state${compact ? ' empty-state--compact' : ''}`}>
      <div className="empty-state__art" aria-hidden="true">
        <span style={{ '--c': 'var(--spine-red)', '--h': '70%' }} />
        <span style={{ '--c': 'var(--spine-yellow)', '--h': '92%' }} />
        <span style={{ '--c': 'var(--spine-navy)', '--h': '80%' }} />
        <span className="empty-state__lean" style={{ '--c': 'var(--spine-green)', '--h': '86%' }} />
      </div>
      <h3 className="empty-state__title">{title}</h3>
      {message && <p className="empty-state__message">{message}</p>}
      {action && <div className="empty-state__action">{action}</div>}
    </div>
  )
}
