'use client'

import { useEffect } from 'react'

/**
 * Stops the page scrolling while an overlay is open. The lock goes on <html>
 * because globals.css sets overflow-x there, which makes <html> the scroller
 * and leaves overflow on <body> without effect. Overlays on Lenis pages also
 * need `data-lenis-prevent`, since Lenis scrolls programmatically.
 */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    return () => {
      root.style.overflow = previous
    }
  }, [active])
}
