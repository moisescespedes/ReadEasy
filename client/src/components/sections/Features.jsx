import './Features.css'

const FEATURES = [
  {
    color: 'var(--spine-red)',
    title: 'Track every book',
    body: 'Log what you are reading, what you finished, and what is next. Shelves, ratings, and notes, without the clutter.',
  },
  {
    color: 'var(--spine-yellow)',
    title: 'Follow other readers',
    body: 'See what your friends are reading, what they loved, and what they abandoned. Swap reviews and recommendations.',
  },
  {
    color: 'var(--spine-green)',
    title: 'Understand your habits',
    body: 'Pages per week, favorite genres, reading streaks. Your history turned into charts you will actually look at.',
  },
]

export default function Features() {
  return (
    <section id="features" className="section">
      <div className="container">
        <div className="section__head">
          <span className="eyebrow">Features</span>
          <h2>Everything your bookshelf needs. Nothing it doesn&apos;t.</h2>
        </div>
        <div className="features__grid">
          {FEATURES.map((f) => (
            <article key={f.title} className="feature-card" style={{ '--c': f.color }}>
              <h3>{f.title}</h3>
              <p>{f.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
