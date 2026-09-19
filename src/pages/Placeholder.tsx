interface PlaceholderProps {
  emoji: string
  title: string
  subtitle: string
}

export default function Placeholder({ emoji, title, subtitle }: PlaceholderProps) {
  return (
    <div style={{ textAlign: 'center', padding: '80px 16px' }}>
      <div style={{ fontSize: 52, marginBottom: 16 }}>{emoji}</div>
      <h1 style={{ fontSize: 20, marginBottom: 8 }}>{title}</h1>
      <p style={{ color: 'var(--color-ink-soft)', fontSize: 14.5 }}>{subtitle}</p>
    </div>
  )
}
