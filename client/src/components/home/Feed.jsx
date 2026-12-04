import { Link } from 'react-router'
import useFeed from '../../hooks/useFeed'
import EmptyState from './EmptyState'
import FeedItem from './FeedItem'
import './Feed.css'

function SkeletonFeed() {
  return (
    <div className="feed__list" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <div key={i} className="feed-item">
          <div className="feed-item__aside"><span className="skeleton skeleton--avatar" /></div>
          <div className="feed-item__main">
            <span className="skeleton skeleton--line skeleton--wide" />
            <span className="skeleton skeleton--line" />
            <span className="skeleton skeleton--line skeleton--short" />
          </div>
        </div>
      ))}
    </div>
  )
}

export default function Feed() {
  const { status, items, hasMore, loadingMore, moreError, loadMore, retry } = useFeed()

  return (
    <section className="feed" aria-labelledby="feed-heading" aria-busy={status === 'loading'}>
      <div className="feed__head">
        <span className="eyebrow">What's happening</span>
        <h2 id="feed-heading" className="feed__heading">Your feed</h2>
      </div>

      {status === 'loading' && <SkeletonFeed />}

      {status === 'error' && (
        <EmptyState
          title="Couldn't load your feed"
          message="Something went wrong on our end. Give it another try."
          action={<button type="button" className="btn btn--outline" onClick={retry}>Try again</button>}
        />
      )}

      {status === 'ready' && items.length === 0 && (
        <EmptyState
          title="Your feed is quiet, for now"
          message="When readers start, finish, and review books, or there's community news, it'll show up here."
          action={<Link to="/community" className="btn btn--primary">Explore the community</Link>}
        />
      )}

      {status === 'ready' && items.length > 0 && (
        <>
          <div className="feed__list">
            {items.map((item) => <FeedItem key={item.id} item={item} />)}
          </div>

          {hasMore && (
            <div className="feed__more">
              <button type="button" className="btn btn--outline" onClick={loadMore} disabled={loadingMore}>
                {loadingMore ? 'Loading…' : 'Load more'}
              </button>
              {moreError && <p className="feed__more-error" role="alert">Couldn't load more. Try again.</p>}
            </div>
          )}
        </>
      )}
    </section>
  )
}
