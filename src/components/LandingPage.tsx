import { landingContent } from '../content/landing'
import { PortalBackdrop } from './visuals/PortalBackdrop'
import { SiteHeader } from './layout/SiteHeader'
import { SiteFooter } from './layout/SiteFooter'
import { HeroSection } from './sections/HeroSection'
import { TransformationSection } from './sections/TransformationSection'
import { JourneySection } from './sections/JourneySection'
import { ExperiencePreviewSection } from './sections/ExperiencePreviewSection'
import { FeatureGrid } from './sections/FeatureGrid'
import { TrustSection } from './sections/TrustSection'
import { FinalCTASection } from './sections/FinalCTASection'
import styles from './LandingPage.module.css'

/**
 * Composition root for the page. Pulls the single content object and hands each
 * section the slice it needs. The order here is the order on the page.
 */
export function LandingPage() {
  const content = landingContent
  return (
    <>
      <a className={styles.skip} href="#main">
        Skip to content
      </a>

      <PortalBackdrop />
      <SiteHeader brand={content.brand} cta={content.hero.cta} />

      <main id="main" className={styles.main} tabIndex={-1}>
        <HeroSection hero={content.hero} />
        <TransformationSection content={content.transformation} />
        <JourneySection content={content.journey} />
        <ExperiencePreviewSection content={content.experience} />
        <FeatureGrid content={content.features} />
        <TrustSection content={content.trust} />
        <FinalCTASection content={content.finalCta} />
      </main>

      <SiteFooter brand={content.brand} footer={content.footer} />
    </>
  )
}
