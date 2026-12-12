import { useEffect, useState } from 'react'

// Give the 160ms exit animation time to finish. Closing panels are inert
// immediately, so keyboard navigation and scrolling can resume underneath.
export function useOverlayPresence(open: boolean) {
  const [present, setPresent] = useState(open)
  useEffect(() => {
    if (open) {
      setPresent(true)
      return
    }
    if (!present) return
    if (
      typeof window.matchMedia !== 'function' ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
      document.documentElement.classList.contains('still')
    ) {
      setPresent(false)
      return
    }
    const timer = window.setTimeout(() => setPresent(false), 170)
    return () => window.clearTimeout(timer)
  }, [open, present])
  return open || present
}
