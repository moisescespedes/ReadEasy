import SpineChart from './SpineChart'
import './ReadingChartCard.css'

/**
 * "Books read this year" card: headline total, a change badge, and the
 * monthly spine chart.
 *
 * @param {{ label: string, value: number }[]} months
 * @param {string} [badge]  e.g. "+24% vs 2025"
 */
export default function ReadingChartCard({ year, months, badge, className = '' }) {
  const total = months.reduce((sum, m) => sum + m.value, 0)

  return (
    <div className={`reading-card ${className}`}>
      <div className="reading-card__head">
        <div>
          <p className="reading-card__label">Books read · {year}</p>
          <p className="reading-card__total">{total} <span>books</span></p>
        </div>
        {badge && <span className="reading-card__badge">{badge}</span>}
      </div>
      <SpineChart data={months} unit="books" />
    </div>
  )
}
