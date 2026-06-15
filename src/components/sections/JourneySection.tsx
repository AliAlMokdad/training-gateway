import type { Journey, JourneyStep } from '../../content/types'
import { SectionShell } from '../primitives/SectionShell'
import { JourneyStepCard } from './JourneyStepCard'
import { useReveal } from '../../hooks/useReveal'
import { cx } from '../../lib/cx'
import styles from './JourneySection.module.css'

function Step({ step, index }: { step: JourneyStep; index: number }) {
  const ref = useReveal<HTMLLIElement>()
  const side = index % 2 === 0 ? styles.left : styles.right
  return (
    <li ref={ref} className={cx(styles.step, side, 'reveal')}>
      <span className={styles.node} aria-hidden="true">
        <span className={styles.nodeDot} />
      </span>
      <div className={styles.cardCell}>
        <JourneyStepCard step={step} index={index} />
      </div>
    </li>
  )
}

export function JourneySection({ content }: { content: Journey }) {
  return (
    <SectionShell
      id="journey"
      eyebrow={content.eyebrow}
      heading={content.heading}
      intro={content.intro}
      headingId="journey-heading"
      align="center"
    >
      <ol className={styles.path}>
        {content.steps.map((step, i) => (
          <Step key={step.id} step={step} index={i} />
        ))}
      </ol>
    </SectionShell>
  )
}
