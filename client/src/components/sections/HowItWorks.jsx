import './HowItWorks.css'

const STEPS = [
  { title: 'Build your shelf', body: 'Add books by title or author, or import your history from Goodreads.', color: 'var(--spine-red)' },
  { title: 'Find your people', body: 'Follow friends and readers with great taste to see their shelves and reviews.', color: 'var(--spine-yellow)' },
  { title: 'Watch it add up', body: 'Log as you read, and your stats and recommendations update with every page.', color: 'var(--spine-green)' },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section">
      <div className="container">
        <div className="section__head">
          <span className="eyebrow">How it works</span>
          <h2>Three steps to a smarter shelf.</h2>
        </div>
        <ol className="steps">
          {STEPS.map((s, i) => (
            <li key={s.title} className="step" style={{ '--c': s.color }}>
              <span className="step__num">{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
