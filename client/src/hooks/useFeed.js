import { useEffect, useState } from 'react'
import { fetchFeed } from '../api/home'

/**
 * Cursor-paginated feed.
 * status: 'loading' (first page) | 'ready' | 'error'
 */
export default function useFeed() {
  const [items, setItems] = useState([])
  const [cursor, setCursor] = useState(null)
  const [status, setStatus] = useState('loading')
  const [loadingMore, setLoadingMore] = useState(false)
  const [moreError, setMoreError] = useState(false)
  const [reloadKey, setReloadKey] = useState(0)

  // First page (and retries of it).
  useEffect(() => {
    let cancelled = false
    fetchFeed()
      .then((data) => {
        if (cancelled) return
        setItems(data.items)
        setCursor(data.next_cursor)
        setStatus('ready')
      })
      .catch(() => { if (!cancelled) setStatus('error') })
    return () => { cancelled = true }
  }, [reloadKey])

  function retry() {
    setStatus('loading')
    setReloadKey((k) => k + 1)
  }

  async function loadMore() {
    if (!cursor || loadingMore) return
    setLoadingMore(true)
    setMoreError(false)
    try {
      const data = await fetchFeed({ before: cursor })
      setItems((prev) => [...prev, ...data.items])
      setCursor(data.next_cursor)
    } catch {
      setMoreError(true)
    } finally {
      setLoadingMore(false)
    }
  }

  return {
    status,
    items,
    hasMore: Boolean(cursor),
    loadingMore,
    moreError,
    loadMore,
    retry,
  }
}
