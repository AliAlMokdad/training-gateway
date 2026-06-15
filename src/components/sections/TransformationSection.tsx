import type { BeforeAfter, Transformation } from '../../content/types'
import { SectionShell } from '../primitives/SectionShell'
import { CheckIcon } from '../icons'
import { useReveal } from '../../hooks/useReveal'
import { cx } from '../../lib/cx'
import { vars } from '../../lib/style'
import styles from './TransformationSection.module.css'

function Panel({
  data,
  tone,
  delay,
}: {
  data: BeforeAfter
  tone: 'before' | 'after'
  delay: number
}) {
  const ref = useReveal<HTMLDivElement>()
  return (
    <div
      ref={ref}
      className={cx(styles.panel, styles[tone], 'reveal')}
      style={vars({ '--reveal-delay': `${delay}ms` })}
    >
      <span className={styles.caption}>{data.caption}</span>
      <ul className={styles.list}>
        {data.points.map((point) => (
          <li key={point} className={styles.item}>
            <span className={styles.marker} aria-hidden="true">
              {tone === 'after' ? (
                <CheckIcon className={styles.check} />
              ) : (
                <span className={styles.dot} />
              )}
            </span>
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function TransformationSection({ content }: { content: Transformation }) {
  return (
    <SectionShell
      id="transformation"
      eyebrow={content.eyebrow}
      heading={content.heading}
      intro={content.intro}
      headingId="transformation-heading"
      align="center"
    >
      <div className={styles.grid}>
        <Panel data={content.before} tone="before" delay={0} />
        <div className={styles.bridge} aria-hidden="true">
          <span className={styles.knot}>
            <span className={styles.chev} />
          </span>
        </div>
        <Panel data={content.after} tone="after" delay={140} />
      </div>
    </SectionShell>
  )
}
