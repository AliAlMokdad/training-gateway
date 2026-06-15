import type { Hero } from '../../content/types'
import { CTAButton } from '../primitives/CTAButton'
import { FloatingPreviewCard } from '../visuals/FloatingPreviewCard'
import styles from './HeroSection.module.css'

/** Splits the headline so the configured accent substring can be highlighted. */
function renderHeadline(headline: string, accent: string) {
  const at = headline.indexOf(accent)
  if (at === -1) return headline
  return (
    <>
      {headline.slice(0, at)}
      <span className={styles.accent}>{accent}</span>
      {headline.slice(at + accent.length)}
    </>
  )
}

export function HeroSection({ hero }: { hero: Hero }) {
  return (
    <section id="top" className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.portal} aria-hidden="true">
        <span className={styles.beam} />
        <span className={styles.ring} />
        <span className={styles.ringWide} />
        <span className={styles.core} />
      </div>

      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}>{hero.eyebrow}</p>
          <h1 id="hero-heading" className={styles.headline}>
            {renderHeadline(hero.headline, hero.headlineAccent)}
          </h1>
          <p className={styles.sub}>{hero.subheadline}</p>
          <div className={styles.actions}>
            <CTAButton label={hero.cta.label} href={hero.cta.href} size="lg" />
          </div>
          <p className={styles.trust}>{hero.trustLine}</p>
        </div>

        <div className={styles.visual}>
          <FloatingPreviewCard preview={hero.preview} />
        </div>
      </div>

      <a className={styles.scroll} href="#transformation" aria-label="Scroll to the next section">
        <span className={styles.scrollText}>Scroll</span>
        <span className={styles.scrollLine} aria-hidden="true" />
      </a>
    </section>
  )
}
