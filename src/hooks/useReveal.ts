import { useEffect, useRef } from 'react'

/**
 * Adds the `is-visible` class the first time an element scrolls into view,
 * which drives the CSS reveal transition defined in global.css. Fires once,
 * then unobserves. Respects prefers-reduced-motion by revealing immediately
 * and never animating.
 *
 * Usage:
 *   const ref = useReveal<HTMLDivElement>()
 *   <div ref={ref} className={cx(styles.block, 'reveal')}>…</div>
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>(
  threshold = 0.16,
  rootMargin = '0px 0px -8% 0px',
) {
  const ref = useRef<T>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      node.classList.add('is-visible')
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        }
      },
      { threshold, rootMargin },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [threshold, rootMargin])

  return ref
}
