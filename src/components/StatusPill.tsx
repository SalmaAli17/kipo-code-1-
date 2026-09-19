import type { PlanStatus } from '../data/types'
import './components.css'

const STATUS_MAP: Record<PlanStatus, { emoji: string; label: string; bg: string; color: string }> = {
  'on-track': { emoji: '🟢', label: "You're on track", bg: 'var(--color-ontrack-bg)', color: 'var(--color-ontrack)' },
  almost: { emoji: '🟡', label: 'Almost there', bg: 'var(--color-amber-bg)', color: '#a2761f' },
  behind: { emoji: '🔴', label: "You're behind your plan", bg: 'var(--color-red-bg)', color: 'var(--color-red)' },
}

export default function StatusPill({ status }: { status: PlanStatus }) {
  const s = STATUS_MAP[status]
  return (
    <span className="kp-status-pill" style={{ background: s.bg, color: s.color }}>
      <span>{s.emoji}</span>
      <span>{s.label}</span>
    </span>
  )
}

export { STATUS_MAP }
