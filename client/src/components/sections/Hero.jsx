import { Link } from 'react-router'
import SpineChart from '../SpineChart'
import './Hero.css'

// Sample data for the preview card — replace with the user's real stats later.
const SAMPLE_MONTHS = [
  { label: 'Jan', value: 3 },
  { label: 'Feb', value: 2 },
  { label: 'Mar', value: 5 },
  { label: 'Apr', value: 4 },
  { label: 'May', value: 6 },
  { label: 'Jun', value: 4 },
  { label: 'Jul', value: 7 },
]

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero__grid">
        <div className="hero__copy">
          <span className="eyebrow">Read together</span>
          <h1>
            Every book you read tells a <span className="highlight">story</span> about you.
          </h1>
          <p className="hero__lede">
            ReadEasy is a cleaner home for your bookshelf. Track what you read,
            see what your friends are reading, and watch your habits come to life.
          </p>
          <div className="hero__actions">
            <a href="#get-started" className="btn btn--primary">Start your shelf</a>
            <Link to="/insights" className="btn btn--outline">See the insights</Link>
          </div>
        </div>

        <div className="hero__card">
          <div className="hero__card-head">
            <div>
              <p className="hero__card-label">Books read · 2026</p>
              <p className="hero__card-total">31 <span>books</span></p>
            </div>
            <span className="hero__card-badge">+24% vs 2025</span>
          </div>
          <SpineChart data={SAMPLE_MONTHS} unit="books" />
        </div>
      </div>
    </section>
  )
}
