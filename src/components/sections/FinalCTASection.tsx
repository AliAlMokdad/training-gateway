import type { FinalCta } from '../../content/types'
import { CTAButton } from '../primitives/CTAButton'
import { useReveal } from '../../hooks/useReveal'
import { cx } from '../../lib/cx'
import styles from './FinalCTASection.module.css'

export function FinalCTASection({ content }: { content: FinalCta }) {
  const ref = useReveal<HTMLDivElement>()
  return (
    <section className={styles.section} aria-labelledby="final-heading">
      <div className={styles.glow} aria-hidden="true" />
      <div ref={ref} className={cx(styles.inner, 'reveal')}>
        <p className={styles.eyebrow}>{content.eyebrow}</p>
        <h2 id="final-heading" className={styles.line}>
          {content.line}
        </h2>
        <div className={styles.actions}>
          <CTAButton label={content.cta.label} href={content.cta.href} size="lg" />
        </div>
        <p className={styles.reassurance}>{content.reassurance}</p>
      </div>
    </section>
  )
}
