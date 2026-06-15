import type { CSSProperties } from 'react'

/**
 * Build an inline style object that may include CSS custom properties (--x),
 * which React's CSSProperties type does not allow directly. Keeps component
 * call sites clean and free of repeated casts.
 */
export function vars(values: Record<`--${string}`, string | number>): CSSProperties {
  return values as CSSProperties
}
