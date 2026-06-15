import type { JourneyStep } from '../../content/types'
import styles from './JourneyStepCard.module.css'

/** A single stop on the journey path. Reused for all seven steps. */
export function JourneyStepCard({ step, index }: { step: JourneyStep; index: number }) {
  return (
    <article className={styles.card}>
      <span className={styles.num} aria-hidden="true">
        {String(index + 1).padStart(2, '0')}
      </span>
      <div className={styles.body}>
        <span className={styles.label}>{step.label}</span>
        <h3 className={styles.name}>{step.name}</h3>
        <p className={styles.desc}>{step.description}</p>
      </div>
    </article>
  )
}
