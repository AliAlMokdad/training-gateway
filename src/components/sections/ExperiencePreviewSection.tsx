import type { ExperiencePreview, ExperiencePreviewItem } from '../../content/types'
import { SectionShell } from '../primitives/SectionShell'
import { PreviewCard } from './PreviewCard'
import { useReveal } from '../../hooks/useReveal'
import { cx } from '../../lib/cx'
import { vars } from '../../lib/style'
import styles from './ExperiencePreviewSection.module.css'

function Cell({ item, index }: { item: ExperiencePreviewItem; index: number }) {
  const ref = useReveal<HTMLDivElement>()
  return (
    <div
      ref={ref}
      className={cx(styles.cell, 'reveal')}
      style={vars({ '--reveal-delay': `${(index % 3) * 90}ms` })}
    >
      <PreviewCard item={item} />
    </div>
  )
}

export function ExperiencePreviewSection({ content }: { content: ExperiencePreview }) {
  return (
    <SectionShell
      id="experience"
      eyebrow={content.eyebrow}
      heading={content.heading}
      intro={content.intro}
      headingId="experience-heading"
      width="wide"
    >
      <div className={styles.grid}>
        {content.items.map((item, i) => (
          <Cell key={item.kind} item={item} index={i} />
        ))}
      </div>
    </SectionShell>
  )
}
