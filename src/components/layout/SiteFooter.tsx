import type { Brand, Footer } from '../../content/types'
import { BrandMark } from '../icons'
import styles from './SiteFooter.module.css'

export function SiteFooter({ brand, footer }: { brand: Brand; footer: Footer }) {
  const year = new Date().getFullYear()
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.brandRow}>
          <BrandMark className={styles.mark} />
          <div>
            <p className={styles.name}>{brand.name}</p>
            <p className={styles.note}>{footer.note}</p>
          </div>
        </div>
        <div className={styles.meta}>
          <a className={styles.top} href="#top">
            Back to top
          </a>
          <p className={styles.legal}>
            © {year} {footer.legal}
          </p>
        </div>
      </div>
    </footer>
  )
}
