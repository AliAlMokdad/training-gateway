import type { Trust, TrustPoint } from '../../content/types'
import { SectionShell } from '../primitives/SectionShell'
import { CheckIcon } from '../icons'
import { useReveal } from '../../hooks/useReveal'
import { cx } from '../../lib/cx'
import { vars } from '../../lib/style'
import styles from './TrustSection.module.css'

function Point({ point, index }: { point: TrustPoint; index: number }) {
  const ref = useReveal<HTMLLIElement>()
  return (
    <li
      ref={ref}
      className={cx(styles.point, 'reveal')}
      style={vars({ '--reveal-delay': `${(index % 3) * 80}ms` })}
    >
      <span className={styles.icon} aria-hidden="true">
        <CheckIcon className={styles.check} />
      </span>
      <div>
        <h3 className={styles.title}>{point.title}</h3>
        <p className={styles.desc}>{point.description}</p>
      </div>
    </li>
  )
}

export function TrustSection({ content }: { content: Trust }) {
  return (
    <div className={styles.band}>
      <SectionShell
        id="trust"
        eyebrow={content.eyebrow}
        heading={content.heading}
        headingId="trust-heading"
        align="center"
      >
        <ul className={styles.grid}>
          {content.points.map((point, i) => (
            <Point key={point.title} point={point} index={i} />
          ))}
        </ul>
      </SectionShell>
    </div>
  )
}
