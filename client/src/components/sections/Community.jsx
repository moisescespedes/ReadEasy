import './Community.css'

// Sample activity — replace with the friends feed from the API later.
const ACTIVITY = [
  { name: 'Maya R.', initials: 'MR', color: 'var(--spine-red)', action: 'finished', book: 'The Left Hand of Darkness', rating: 5, when: '2h ago' },
  { name: 'Jordan P.', initials: 'JP', color: 'var(--spine-yellow)', action: 'started', book: 'Middlemarch', when: '5h ago' },
  { name: 'Sam K.', initials: 'SK', color: 'var(--spine-green)', action: 'wants to read', book: 'Piranesi', when: 'yesterday' },
  { name: 'Alex T.', initials: 'AT', color: 'var(--spine-slate)', action: 'finished', book: 'Dune', rating: 4, when: 'yesterday' },
]

// Spine height (px) and color for each trending title on the shelf.
const TRENDING = [
  { title: 'Pride and Prejudice', h: 210, color: 'var(--spine-red)' },
  { title: 'Dune', h: 240, color: 'var(--spine-navy)' },
  { title: 'Piranesi', h: 180, color: 'var(--spine-yellow)' },
  { title: 'Middlemarch', h: 230, color: 'var(--spine-slate)' },
  { title: 'Beloved', h: 195, color: 'var(--spine-green)' },
  { title: 'Frankenstein', h: 220, color: 'var(--spine-red)' },
  { title: 'Kindred', h: 185, color: 'var(--spine-yellow)' },
]

// Spines dark enough to need white text.
const DARK_SPINES = ['var(--spine-red)', 'var(--spine-navy)', 'var(--spine-slate)']

function Stars({ rating }) {
  return (
    <span className="stars" aria-label={`${rating} out of 5 stars`}>
      {'★'.repeat(rating)}<span className="stars__empty">{'★'.repeat(5 - rating)}</span>
    </span>
  )
}

export default function Community() {
  return (
    <section id="community" className="section section--white">
      <div className="container">
        <div className="section__head">
          <span className="eyebrow">Community</span>
          <h2>See what your friends are reading.</h2>
        </div>

        <div className="community__grid">
          <div className="feed">
            <p className="panel-title">Friend activity</p>
            <ul>
              {ACTIVITY.map((a) => (
                <li key={a.name + a.book} className="feed__item">
                  <span className="avatar" style={{ '--c': a.color }}>{a.initials}</span>
                  <div className="feed__body">
                    <p>
                      <strong>{a.name}</strong> {a.action} <em>{a.book}</em>
                    </p>
                    <p className="feed__meta">
                      {a.rating && <Stars rating={a.rating} />}
                      <span>{a.when}</span>
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="shelf-panel">
            <p className="panel-title">Trending this week</p>
            <div className="shelf">
              {TRENDING.map((b) => (
                <div
                  key={b.title}
                  className="shelf__book"
                  title={b.title}
                  style={{
                    height: `${b.h}px`,
                    '--c': b.color,
                    color: DARK_SPINES.includes(b.color) ? '#fff' : 'var(--spine-navy)',
                  }}
                >
                  <span>{b.title}</span>
                </div>
              ))}
            </div>
            <div className="shelf__board" />
          </div>
        </div>
      </div>
    </section>
  )
}
