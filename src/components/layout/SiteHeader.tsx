import { useEffect, useState } from 'react'
import type { Brand, Cta } from '../../content/types'
import { BrandMark } from '../icons'
import { CTAButton } from '../primitives/CTAButton'
import { cx } from '../../lib/cx'
import styles from './SiteHeader.module.css'

/** Fixed top bar: brand mark on the left, the single CTA on the right.
 *  Gains a frosted background and hairline once the page is scrolled. */
export function SiteHeader({ brand, cta }: { brand: Brand; cta: Cta }) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className={cx(styles.header, scrolled && styles.scrolled)}>
      <div className={styles.inner}>
        <a className={styles.brand} href="#top" aria-label={`${brand.name}, back to top`}>
          <BrandMark className={styles.mark} />
          <span className={styles.brandText}>
            <span className={styles.name}>{brand.name}</span>
            <span className={styles.kicker}>{brand.kicker}</span>
          </span>
        </a>
        <CTAButton
          label={cta.label}
          href={cta.href}
          size="md"
          showArrow={false}
          className={styles.cta}
        />
      </div>
    </header>
  )
}
