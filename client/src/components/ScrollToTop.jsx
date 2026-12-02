import { useEffect } from 'react'
import { useLocation } from 'react-router'

// React Router keeps the old scroll position between pages; start each page at the top.
// Same-page #anchor links are left alone so they can still scroll to their target.
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (!hash) window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
