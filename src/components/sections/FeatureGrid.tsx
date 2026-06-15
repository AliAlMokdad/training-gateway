import type { Feature, FeatureSection } from '../../content/types'
import { SectionShell } from '../primitives/SectionShell'
import { FeatureGlyph } from '../icons'
import { useReveal } from '../../hooks/useReveal'
import { cx } from '../../lib/cx'
import { vars } from '../../lib/style'
import styles from './FeatureGrid.module.css'

function FeatureItem({ feature, index }: { feature: Feature; index: number }) {
  const ref = useReveal<HTMLLIElement>()
  return (
    <li
      ref={ref}
      className={cx(styles.item, 'reveal')}
      style={vars({ '--reveal-delay': `${(index % 4) * 70}ms` })}
    >
      <span className={styles.icon}>
        <FeatureGlyph name={feature.icon} className={styles.glyph} />
      </span>
      <h3 className={styles.title}>{feature.title}</h3>
      <p className={styles.desc}>{feature.description}</p>
    </li>
  )
}

export function FeatureGrid({ content }: { content: FeatureSection }) {
  return (
    <SectionShell
      id="features"
      eyebrow={content.eyebrow}
      heading={content.heading}
      intro={content.intro}
      headingId="features-heading"
      width="wide"
    >
      <ul className={styles.grid}>
        {content.items.map((feature, i) => (
          <FeatureItem key={feature.icon} feature={feature} index={i} />
        ))}
      </ul>
    </SectionShell>
  )
}
