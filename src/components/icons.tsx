import type { FeatureIcon } from '../content/types'

interface IconProps {
  className?: string
}

/** Shared SVG attributes for the line-icon set (consistent stroke + caps). */
const line = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.5,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const

export function ArrowRight({ className }: IconProps) {
  return (
    <svg {...line} className={className} aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  )
}

/** The "threshold" doorway glyph used as the brand mark. */
export function BrandMark({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path d="M7 21V11a5 5 0 0 1 10 0v10" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M4.5 21h15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M12 21v-6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity="0.45" />
    </svg>
  )
}

export function CheckIcon({ className }: IconProps) {
  return (
    <svg {...line} className={className} aria-hidden="true">
      <path d="m4.5 12.5 5 5 10-11" />
    </svg>
  )
}

/** Feature-grid glyph, selected by name from the content model. */
export function FeatureGlyph({ name, className }: { name: FeatureIcon } & IconProps) {
  switch (name) {
    case 'modules':
      return (
        <svg {...line} className={className} aria-hidden="true">
          <rect x="3.5" y="4" width="17" height="5" rx="1.5" />
          <rect x="3.5" y="11.5" width="17" height="5" rx="1.5" opacity="0.55" />
          <path d="M7 19.5h10" opacity="0.4" />
        </svg>
      )
    case 'interactive':
      return (
        <svg {...line} className={className} aria-hidden="true">
          <path d="M6 4.5 11 19l2.2-5.8L19 11z" />
          <path d="m14 14 4.5 4.5" />
        </svg>
      )
    case 'reflection':
      return (
        <svg {...line} className={className} aria-hidden="true">
          <path d="M12 3c.45 5 1.6 6.1 6.5 6.5-4.9.4-6.05 1.5-6.5 6.5-.45-5-1.6-6.1-6.5-6.5C10.4 9.1 11.55 8 12 3Z" />
        </svg>
      )
    case 'assessment':
      return (
        <svg {...line} className={className} aria-hidden="true">
          <rect x="5" y="4" width="14" height="16.5" rx="2" />
          <path d="M9.5 3.5h5V6h-5z" />
          <path d="m9 13 2.2 2.2L15.5 11" />
        </svg>
      )
    case 'progress':
      return (
        <svg {...line} className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" opacity="0.3" />
          <path d="M12 3.5a8.5 8.5 0 0 1 6 14.5" />
        </svg>
      )
    case 'journal':
      return (
        <svg {...line} className={className} aria-hidden="true">
          <path d="M6 4h11a1 1 0 0 1 1 1v15H7a1 1 0 0 1-1-1z" />
          <path d="M6 18.5a1.5 1.5 0 0 0 1.5 1.5H18" />
          <path d="M9.5 8h5" opacity="0.5" />
          <path d="M9.5 11.5h5" opacity="0.5" />
        </svg>
      )
    case 'certificate':
      return (
        <svg {...line} className={className} aria-hidden="true">
          <circle cx="12" cy="9" r="5" />
          <path d="M9 13.2 8 21l4-2.2L16 21l-1-7.8" />
        </svg>
      )
    case 'language':
      return (
        <svg {...line} className={className} aria-hidden="true">
          <circle cx="12" cy="12" r="8.5" />
          <path d="M3.5 12h17" opacity="0.6" />
          <path d="M12 3.5c2.6 2.6 2.6 14.4 0 17" />
          <path d="M12 3.5c-2.6 2.6-2.6 14.4 0 17" opacity="0.6" />
        </svg>
      )
    case 'mobile':
      return (
        <svg {...line} className={className} aria-hidden="true">
          <rect x="7" y="3" width="10" height="18" rx="2.5" />
          <path d="M11 17.8h2" />
        </svg>
      )
    case 'admin':
      return (
        <svg {...line} className={className} aria-hidden="true">
          <path d="M4 7h16" />
          <circle cx="15" cy="7" r="2" />
          <path d="M4 12h16" />
          <circle cx="9" cy="12" r="2" />
          <path d="M4 17h16" />
          <circle cx="14" cy="17" r="2" />
        </svg>
      )
  }
}
