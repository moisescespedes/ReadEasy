import { useEffect, useState } from 'react'
import { fetchRecommendations } from '../api/home'

/** status: 'loading' | 'ready' | 'error' */
export default function useRecommendations() {
  const [state, setState] = useState({ status: 'loading', items: [] })
  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let cancelled = false
    fetchRecommendations()
      .then((data) => { if (!cancelled) setState({ status: 'ready', items: data.recommendations }) })
      .catch(() => { if (!cancelled) setState({ status: 'error', items: [] }) })
    return () => { cancelled = true }
  }, [reloadKey])

  function retry() {
    setState({ status: 'loading', items: [] })
    setReloadKey((k) => k + 1)
  }

  return { ...state, retry }
}
