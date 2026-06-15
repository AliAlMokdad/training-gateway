import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'
import { useReveal } from '../../hooks/useReveal'
import styles from './SectionShell.module.css'

interface SectionShellProps {
  id?: string
  eyebrow?: string
  heading?: string
  intro?: string
  align?: 'left' | 'center'
  width?: 'default' | 'narrow' | 'wide'
  /** id applied to the heading so the section can be aria-labelledby it. */
  headingId?: string
  className?: string
  children?: ReactNode
}

/**
 * Consistent section wrapper: handles vertical rhythm, max-width, and the
 * shared eyebrow / heading / intro header block (revealed on scroll as a unit).
 * Every content section composes this so the page reads as one cadence.
 */
export function SectionShell({
  id,
  eyebrow,
  heading,
  intro,
  align = 'left',
  width = 'default',
  headingId,
  className,
  children,
}: SectionShellProps) {
  const headRef = useReveal<HTMLElement>()
  const hasHead = Boolean(eyebrow || heading || intro)

  return (
    <section
      id={id}
      className={cx(styles.section, className)}
      aria-labelledby={heading && headingId ? headingId : undefined}
    >
      <div className={cx(styles.inner, styles[width])}>
        {hasHead && (
          <header ref={headRef} className={cx(styles.head, styles[align], 'reveal')}>
            {eyebrow && <p className={styles.eyebrow}>{eyebrow}</p>}
            {heading && (
              <h2 id={headingId} className={styles.heading}>
                {heading}
              </h2>
            )}
            {intro && <p className={styles.intro}>{intro}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  )
}
