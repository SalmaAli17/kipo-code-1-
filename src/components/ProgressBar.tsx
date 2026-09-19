import './components.css'

interface ProgressBarProps {
  percent: number
  color?: string
  thin?: boolean
  trackColor?: string
}

export default function ProgressBar({ percent, color, thin, trackColor }: ProgressBarProps) {
  const clamped = Math.max(0, Math.min(100, percent))
  return (
    <div
      className={`kp-progress-track ${thin ? 'thin' : ''}`}
      style={trackColor ? { background: trackColor } : undefined}
    >
      <div
        className="kp-progress-fill"
        style={{ width: `${clamped}%`, background: color ?? 'var(--color-green)' }}
      />
    </div>
  )
}
