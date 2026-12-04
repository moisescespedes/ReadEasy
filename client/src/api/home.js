// Data for the signed-in home page. Shapes mirror the Flask models' to_dict().
import { api } from './client'

/**
 * @typedef {Object} Book
 * @property {number} id
 * @property {string} title
 * @property {string} author
 * @property {string|null} isbn
 * @property {string|null} cover_url
 * @property {string|null} description
 * @property {number|null} published_year
 */

/**
 * @typedef {Object} Recommendation
 * @property {number} id
 * @property {Book} book
 * @property {number} score
 * @property {string|null} reason   e.g. "Because you finished Piranesi"
 * @property {string|null} source   e.g. "similar_readers"
 * @property {string} created_at
 */

/**
 * @typedef {Object} FeedActor
 * @property {number} id
 * @property {string} name
 * @property {string|null} avatar_url
 */

/**
 * @typedef {Object} FeedItem
 * @property {number} id
 * @property {'activity'|'post'|'news'} kind
 * @property {FeedActor|null} actor      null for news
 * @property {Book|null} book
 * @property {'started'|'finished'|'rated'|'shelved'|null} action   activity only
 * @property {number|null} rating        1–5, when action === 'rated'
 * @property {string|null} title         news headline
 * @property {string|null} body          post text / news summary
 * @property {string|null} link_url      news link
 * @property {string} created_at
 */

/** @returns {Promise<{ recommendations: Recommendation[] }>} */
export function fetchRecommendations({ limit = 6 } = {}) {
  return api.get(`/recommendations?limit=${limit}`)
}

/** @returns {Promise<{ items: FeedItem[], next_cursor: number|null }>} */
export function fetchFeed({ before, limit = 20 } = {}) {
  const params = new URLSearchParams({ limit })
  if (before) params.set('before', before)
  return api.get(`/feed?${params}`)
}
