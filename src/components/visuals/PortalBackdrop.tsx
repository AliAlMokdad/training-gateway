import styles from './PortalBackdrop.module.css'

/**
 * Fixed, full-viewport atmosphere behind all content: layered aurora gradients
 * (the "light through the doorway"), an optional generated texture, and a fine
 * grain. Purely decorative, so it is hidden from assistive tech and never
 * intercepts pointer events. The page is fully designed without the image, so a
 * missing /public/hero-atmosphere.jpg simply leaves the CSS aurora in place.
 */
export function PortalBackdrop() {
  return (
    <div className={styles.backdrop} aria-hidden="true">
      <div className={styles.aurora} />
      <div className={styles.texture} />
      <div className={styles.grain} />
      <div className={styles.vignette} />
    </div>
  )
}
