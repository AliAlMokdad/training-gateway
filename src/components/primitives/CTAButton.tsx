import { ArrowRight } from '../icons'
import { cx } from '../../lib/cx'
import styles from './CTAButton.module.css'

interface CTAButtonProps {
  label: string
  href: string
  variant?: 'primary' | 'ghost'
  size?: 'md' | 'lg'
  showArrow?: boolean
  className?: string
}

/**
 * The single CTA control used across the page. Rendered as an anchor because
 * it navigates to the training platform, which keeps it natively keyboard
 * operable and focusable. The label + href come from the content model.
 */
export function CTAButton({
  label,
  href,
  variant = 'primary',
  size = 'md',
  showArrow = true,
  className,
}: CTAButtonProps) {
  // While the link is still the placeholder "#", don't let it jump to the top
  // of the page. Once TRAINING_URL is set in landing.ts it navigates normally.
  const isPlaceholder = href === '#'
  return (
    <a
      href={href}
      onClick={isPlaceholder ? (e) => e.preventDefault() : undefined}
      className={cx(styles.btn, styles[variant], styles[size], className)}
    >
      <span className={styles.sheen} aria-hidden="true" />
      <span className={styles.label}>{label}</span>
      {showArrow && <ArrowRight className={styles.arrow} />}
    </a>
  )
}
