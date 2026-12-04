import Avatar from '../Avatar'
import BookCover from './BookCover'

const ACTION_TEXT = {
  started: 'started reading',
  finished: 'finished',
  rated: 'rated',
  shelved: 'added to their shelf',
}

const relative = new Intl.RelativeTimeFormat(undefined, { numeric: 'auto' })
const UNITS = [
  ['year', 365 * 24 * 3600],
  ['month', 30 * 24 * 3600],
  ['week', 7 * 24 * 3600],
  ['day', 24 * 3600],
  ['hour', 3600],
  ['minute', 60],
]

/** "3 hours ago", "yesterday", "just now". Server timestamps are UTC. */
function timeAgo(iso) {
  const utc = /[zZ]|[+-]\d\d:\d\d$/.test(iso) ? iso : `${iso}Z`
  const seconds = (new Date(utc).getTime() - Date.now()) / 1000
  for (const [unit, size] of UNITS) {
    if (Math.abs(seconds) >= size) return relative.format(Math.round(seconds / size), unit)
  }
  return 'just now'
}

function Stars({ rating }) {
  return (
    <span className="feed-item__stars" role="img" aria-label={`${rating} out of 5 stars`}>
      {'★'.repeat(rating)}<span className="feed-item__stars-empty">{'★'.repeat(5 - rating)}</span>
    </span>
  )
}

function BookChip({ book }) {
  return (
    <div className="feed-item__book">
      <BookCover book={book} width={44} />
      <div>
        <p className="feed-item__book-title">{book.title}</p>
        <p className="feed-item__book-author">{book.author}</p>
      </div>
    </div>
  )
}

function ActivityBody({ item }) {
  return (
    <>
      <p className="feed-item__line">
        <strong>{item.actor?.name}</strong> {ACTION_TEXT[item.action] || 'updated'}{' '}
        {item.book && <em>{item.book.title}</em>}
        {item.action === 'rated' && item.rating ? <> <Stars rating={item.rating} /></> : null}
      </p>
      {item.book && <BookChip book={item.book} />}
    </>
  )
}

function PostBody({ item }) {
  return (
    <>
      <p className="feed-item__line"><strong>{item.actor?.name}</strong></p>
      {item.body && <p className="feed-item__body">{item.body}</p>}
      {item.book && <BookChip book={item.book} />}
    </>
  )
}

function NewsBody({ item }) {
  return (
    <>
      <span className="feed-item__badge">Community</span>
      {item.title && <h3 className="feed-item__title">{item.title}</h3>}
      {item.body && <p className="feed-item__body">{item.body}</p>}
      {item.book && <BookChip book={item.book} />}
      {item.link_url && (
        <a className="feed-item__link" href={item.link_url} target="_blank" rel="noopener noreferrer">
          Read more →
        </a>
      )}
    </>
  )
}

const BODIES = { activity: ActivityBody, post: PostBody, news: NewsBody }

/** @param {{ item: import('../../api/home').FeedItem }} props */
export default function FeedItem({ item }) {
  const Body = BODIES[item.kind]
  if (!Body) return null // unknown kind from a newer server: skip rather than crash

  return (
    <article className={`feed-item feed-item--${item.kind}`}>
      <div className="feed-item__aside">
        {item.actor
          ? <Avatar user={item.actor} size={40} />
          : <span className="feed-item__news-icon" aria-hidden="true" />}
      </div>
      <div className="feed-item__main">
        <Body item={item} />
        <time className="feed-item__time" dateTime={item.created_at}>{timeAgo(item.created_at)}</time>
      </div>
    </article>
  )
}
