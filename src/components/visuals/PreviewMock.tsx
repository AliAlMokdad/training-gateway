import type { PreviewKind } from '../../content/types'
import { vars } from '../../lib/style'
import styles from './PreviewMock.module.css'

function WindowDots() {
  return (
    <span className={styles.dots}>
      <span />
      <span />
      <span />
    </span>
  )
}

/**
 * Miniature, non-interactive UI snapshots of the product, one per preview kind.
 * Drawn entirely in CSS so there are no stock images and nothing pretends to be
 * clickable. Decorative: the meaning lives in the PreviewCard heading + caption.
 */
export function PreviewMock({ kind }: { kind: PreviewKind }) {
  return (
    <div className={styles.frame} aria-hidden="true">
      {renderMock(kind)}
    </div>
  )
}

function renderMock(kind: PreviewKind) {
  switch (kind) {
    case 'dashboard':
      return (
        <>
          <div className={styles.bar}>
            <WindowDots />
            <span className={styles.barLabel}>Overview</span>
          </div>
          <div className={styles.dashTop}>
            <div className={styles.ring} style={vars({ '--v': 62 })}>
              <span>62%</span>
            </div>
            <div className={styles.stack}>
              <span className={styles.line} style={{ width: '82%' }} />
              <span className={styles.line} style={{ width: '60%' }} />
              <span className={styles.lineSoft} style={{ width: '70%' }} />
            </div>
          </div>
          <div className={styles.rows}>
            {[78, 46, 90].map((w) => (
              <div key={w} className={styles.row}>
                <span className={styles.rowDot} />
                <span className={styles.rowBar} style={{ width: `${w}%` }} />
              </div>
            ))}
          </div>
        </>
      )

    case 'lesson':
      return (
        <>
          <div className={styles.bar}>
            <WindowDots />
            <span className={styles.barLabel}>Lesson 2</span>
          </div>
          <div className={styles.media}>
            <span className={styles.play} />
          </div>
          <div className={styles.stack}>
            <span className={styles.line} style={{ width: '92%' }} />
            <span className={styles.lineSoft} style={{ width: '78%' }} />
            <span className={styles.lineSoft} style={{ width: '64%' }} />
          </div>
        </>
      )

    case 'journal':
      return (
        <>
          <div className={styles.journalHead}>
            <span className={styles.chip}>Day 04</span>
            <span className={styles.penDot} />
          </div>
          <div className={styles.stack}>
            <span className={styles.line} style={{ width: '96%' }} />
            <span className={styles.lineSoft} style={{ width: '88%' }} />
            <span className={styles.lineSoft} style={{ width: '90%' }} />
            <span className={styles.lineSoft} style={{ width: '52%' }} />
          </div>
          <span className={styles.tag}>insight</span>
        </>
      )

    case 'assessment':
      return (
        <>
          <span className={styles.question} style={{ width: '74%' }} />
          <div className={styles.options}>
            <span className={styles.option} />
            <span className={`${styles.option} ${styles.optionPicked}`}>
              <span className={styles.check} />
            </span>
            <span className={styles.option} />
          </div>
          <div className={styles.miniDots}>
            <span className={styles.on} />
            <span className={styles.on} />
            <span className={styles.on} />
            <span />
            <span />
          </div>
        </>
      )

    case 'progress':
      return (
        <>
          <div className={styles.track7}>
            {[0, 1, 2, 3, 4, 5, 6].map((i) => (
              <span key={i} className={i < 4 ? styles.node : styles.nodeOff} />
            ))}
          </div>
          <div className={styles.pctRow}>
            <span className={styles.bigPct}>57%</span>
            <span className={styles.pctLabel}>complete</span>
          </div>
          <div className={styles.bars}>
            <span style={{ height: '40%' }} />
            <span style={{ height: '65%' }} />
            <span style={{ height: '52%' }} />
            <span style={{ height: '80%' }} />
            <span style={{ height: '70%' }} />
          </div>
        </>
      )

    case 'certificate':
      return (
        <div className={styles.cert}>
          <span className={styles.seal} />
          <span className={styles.certLine} style={{ width: '55%' }} />
          <span className={styles.lineSoft} style={{ width: '78%' }} />
          <span className={styles.lineSoft} style={{ width: '66%' }} />
          <span className={styles.certSig} />
        </div>
      )

    case 'admin':
      return (
        <>
          <div className={styles.bar}>
            <WindowDots />
            <span className={styles.barLabel}>Content</span>
          </div>
          <div className={styles.adminRows}>
            {[
              { on: true, w: 64 },
              { on: false, w: 56 },
              { on: true, w: 48 },
              { on: false, w: 40 },
            ].map((r) => (
              <div key={r.w} className={styles.adminRow}>
                <span className={styles.rowBar} style={{ width: `${r.w}%` }} />
                <span className={r.on ? styles.toggleOn : styles.toggleOff} />
              </div>
            ))}
          </div>
        </>
      )
  }
}
