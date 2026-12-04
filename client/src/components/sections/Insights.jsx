import ReadingChartCard from '../ReadingChartCard'
import './Insights.css'

// Sample numbers for the preview — swap for API data once it exists.
const STATS = [
  { value: '9,420', label: 'pages read', color: 'var(--spine-yellow)' },
  { value: '31', label: 'books finished', color: 'var(--spine-green)' },
  { value: '4.1', label: 'average rating', color: 'var(--spine-red)' },
  { value: '18', label: 'day streak', color: '#ffffff' },
]

// Books finished per month (sample data until reading analytics exist).
const MONTHS = [
  { label: 'Jan', value: 3 },
  { label: 'Feb', value: 2 },
  { label: 'Mar', value: 5 },
  { label: 'Apr', value: 4 },
  { label: 'May', value: 6 },
  { label: 'Jun', value: 4 },
  { label: 'Jul', value: 7 },
]

const GENRES = [
  { name: 'Literary fiction', pct: 38, color: 'var(--spine-red)' },
  { name: 'Fantasy', pct: 24, color: 'var(--spine-yellow)' },
  { name: 'Sci-fi', pct: 20, color: 'var(--spine-green)' },
  { name: 'Non-fiction', pct: 18, color: '#c9d0da' },
]

export default function Insights() {
  return (
    <section id="insights" className="section insights">
      <div className="container insights__grid">
        <div className="insights__copy">
          <span className="eyebrow">Insights</span>
          <h2>Your year in books, at a glance.</h2>
          <p>
            ReadEasy turns your shelf into a dashboard. See how much you read,
            when you read it, and which genres you keep coming back to.
          </p>
        </div>

        <div className="insights__panel">
          <div className="stats">
            {STATS.map((s) => (
              <div key={s.label} className="stat">
                <span className="stat__value" style={{ color: s.color }}>{s.value}</span>
                <span className="stat__label">{s.label}</span>
              </div>
            ))}
          </div>

          <div className="genres">
            <p className="genres__title">Genre mix</p>
            <div className="genres__bar" role="img"
              aria-label={GENRES.map((g) => `${g.name} ${g.pct}%`).join(', ')}>
              {GENRES.map((g) => (
                <span key={g.name} style={{ flexGrow: g.pct, background: g.color }} />
              ))}
            </div>
            <ul className="genres__legend">
              {GENRES.map((g) => (
                <li key={g.name}>
                  <span className="swatch" style={{ background: g.color }} />
                  {g.name} <strong>{g.pct}%</strong>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ReadingChartCard className="insights__chart" year={2026} months={MONTHS} badge="+24% vs 2025" />
      </div>
    </section>
  )
}
