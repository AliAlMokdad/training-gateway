import type { HeroPreview } from '../../content/types'
import { vars } from '../../lib/style'
import styles from './FloatingPreviewCard.module.css'

/**
 * The hero's floating product glimpse: a small, polished snapshot of the
 * in-product experience. Decorative (hidden from assistive tech); the real
 * meaning is carried by the hero headline and CTA beside it.
 */
export function FloatingPreviewCard({ preview }: { preview: HeroPreview }) {
  return (
    <div className={styles.wrap} aria-hidden="true">
      <div className={styles.card}>
        <div className={styles.head}>
          <span className={styles.context}>{preview.contextLabel}</span>
          <span className={styles.live}>
            <span className={styles.pulse} />
            Live
          </span>
        </div>

        <p className={styles.title}>{preview.title}</p>
        <p className={styles.step}>{preview.activeStep}</p>

        <div className={styles.progress}>
          <div className={styles.track}>
            <div className={styles.fill} style={vars({ '--p': `${preview.progress}%` })} />
          </div>
          <span className={styles.pct}>{preview.progress}%</span>
        </div>

        <div className={styles.upnext}>
          <span className={styles.upLabel}>Up next</span>
          <ul className={styles.upList}>
            {preview.upcoming.map((stepName) => (
              <li key={stepName} className={styles.upItem}>
                <span className={styles.upNode} aria-hidden="true" />
                <span>{stepName}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
