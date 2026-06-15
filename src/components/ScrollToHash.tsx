import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Handles scroll behaviour across client-side navigation:
 * - scrolls to the element matching location.hash (e.g. "/#projects")
 * - scrolls to the top when navigating to a plain path (e.g. "/blog")
 */
export default function ScrollToHash() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) {
        // Defer so the target section is mounted before scrolling.
        requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth' }))
        return
      }
    }
    window.scrollTo({ top: 0 })
  }, [pathname, hash])

  return null
}
