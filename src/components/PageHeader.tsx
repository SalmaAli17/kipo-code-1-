import type { ReactNode } from 'react'
import './components.css'

interface PageHeaderProps {
  title: string
  onBack?: () => void
  action?: ReactNode
}

export default function PageHeader({ title, onBack, action }: PageHeaderProps) {
  return (
    <div className="kp-pageheader">
      {onBack && (
        <button className="kp-back-btn" onClick={onBack} aria-label="Back">
          ←
        </button>
      )}
      <h1 style={{ flex: 1 }}>{title}</h1>
      {action}
    </div>
  )
}
