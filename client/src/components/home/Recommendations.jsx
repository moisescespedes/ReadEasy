import useRecommendations from '../../hooks/useRecommendations'
import BookCover from './BookCover'
import EmptyState from './EmptyState'
import './Recommendations.css'

function RecommendationCard({ rec }) {
  const { book } = rec
  return (
    <li className="rec-card">
      <BookCover book={book} width={56} />
      <div className="rec-card__info">
        <p className="rec-card__title">{book.title}</p>
        <p className="rec-card__author">{book.author}</p>
        {rec.reason && <p className="rec-card__reason">{rec.reason}</p>}
      </div>
    </li>
  )
}

function SkeletonList() {
  return (
    <ul className="recs__list" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <li key={i} className="rec-card rec-card--skeleton">
          <span className="skeleton skeleton--cover" />
          <div className="rec-card__info">
            <span className="skeleton skeleton--line" />
            <span className="skeleton skeleton--line skeleton--short" />
          </div>
        </li>
      ))}
    </ul>
  )
}

export default function Recommendations() {
  const { status, items, retry } = useRecommendations()

  return (
    <section className="recs" aria-labelledby="recs-heading" aria-busy={status === 'loading'}>
      <div className="recs__head">
        <span className="eyebrow">For you</span>
        <h2 id="recs-heading" className="recs__heading">Recommended reads</h2>
      </div>

      {status === 'loading' && <SkeletonList />}

      {status === 'error' && (
        <EmptyState
          compact
          title="Couldn't load recommendations"
          message="Something went wrong on our end."
          action={<button type="button" className="btn btn--outline" onClick={retry}>Try again</button>}
        />
      )}

      {status === 'ready' && items.length === 0 && (
        <EmptyState
          compact
          title="No recommendations yet"
          message="As you log books, we'll learn your taste and suggest what to read next."
        />
      )}

      {status === 'ready' && items.length > 0 && (
        <ul className="recs__list">
          {items.map((rec) => <RecommendationCard key={rec.id} rec={rec} />)}
        </ul>
      )}
    </section>
  )
}
