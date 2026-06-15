import type { ExperiencePreviewItem } from '../../content/types'
import { GlassCard } from '../primitives/GlassCard'
import { PreviewMock } from '../visuals/PreviewMock'
import styles from './PreviewCard.module.css'

/** A product-experience preview: a miniature UI plus its name and caption. */
export function PreviewCard({ item }: { item: ExperiencePreviewItem }) {
  return (
    <GlassCard className={styles.card}>
      <div className={styles.mock}>
        <PreviewMock kind={item.kind} />
      </div>
      <div className={styles.text}>
        <h3 className={styles.name}>{item.name}</h3>
        <p className={styles.caption}>{item.caption}</p>
      </div>
    </GlassCard>
  )
}
