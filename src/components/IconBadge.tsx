import type { ReactNode } from 'react'
import './components.css'

interface IconBadgeProps {
  children: ReactNode
  bg?: string
  size?: 'md' | 'lg'
}

export default function IconBadge({ children, bg, size = 'md' }: IconBadgeProps) {
  return (
    <div
      className={`kp-icon-badge ${size === 'lg' ? 'lg' : ''}`}
      style={{ background: bg ?? 'var(--color-green-bg)' }}
    >
      {children}
    </div>
  )
}
