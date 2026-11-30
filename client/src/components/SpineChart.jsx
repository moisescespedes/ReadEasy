import './SpineChart.css'

// Logo spine colors, cycled across bars.
const SPINE_COLORS = [
  'var(--spine-red)',
  'var(--spine-yellow)',
  'var(--spine-navy)',
  'var(--spine-slate)',
  'var(--spine-green)',
]

/**
 * Bar chart drawn as a row of book spines, echoing the ReadEasy logo.
 *
 * @param {{ label: string, value: number }[]} data
 * @param {string} unit   e.g. "books" — used in labels for screen readers / tooltips
 */
export default function SpineChart({ data, unit = '' }) {
  const max = Math.max(...data.map((d) => d.value), 1)
  const summary = data.map((d) => `${d.label}: ${d.value} ${unit}`).join(', ')

  return (
    <figure className="spine-chart" role="img" aria-label={summary}>
      <div className="spine-chart__bars">
        {data.map((d, i) => (
          <div
            key={d.label}
            className="spine-chart__bar"
            title={`${d.label}: ${d.value} ${unit}`}
            style={{
              '--h': `${(d.value / max) * 100}%`,
              '--c': SPINE_COLORS[i % SPINE_COLORS.length],
              '--i': i,
              // Slightly vary the white band height per spine, like the logo.
              '--band': `${14 + ((i * 7) % 5) * 2}%`,
            }}
          >
            <span className="spine-chart__value">{d.value}</span>
          </div>
        ))}
      </div>
      <div className="spine-chart__labels" aria-hidden="true">
        {data.map((d) => <span key={d.label}>{d.label}</span>)}
      </div>
    </figure>
  )
}
