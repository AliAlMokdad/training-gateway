import type { HTMLAttributes, ReactNode } from 'react'
import { cx } from '../../lib/cx'
import styles from './GlassCard.module.css'

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  /** Optional ambient glow colour behind the card. */
  glow?: 'none' | 'gold' | 'peri'
}

/** Reusable frosted surface: consistent border, blur, radius and shadow. */
export function GlassCard({ children, glow = 'none', className, ...rest }: GlassCardProps) {
  return (
    <div
      className={cx(styles.card, glow !== 'none' && styles[glow], className)}
      {...rest}
    >
      {children}
    </div>
  )
}
