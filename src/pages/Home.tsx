import Card from '../components/Card'
import ProgressBar from '../components/ProgressBar'
import IconBadge from '../components/IconBadge'
import './Home.css'

interface HomeProps {
  onOpenSavings: () => void
}

const BREAKDOWN = [
  { name: 'Bills', emoji: '🧾', bg: 'var(--color-green-bg)', value: 555, percent: 80 },
  { name: 'Groceries', emoji: '📋', bg: 'var(--color-green-bg)', value: 95, percent: 16 },
  { name: 'Transport', emoji: '🚋', bg: 'var(--color-purple-bg)', value: 30, percent: 6 },
]

const FOR_YOU = [
  { logo: '🛒', bg: 'var(--color-green-bg-soft)', name: 'Al Meera Market', sub: '15% off fresh produce this week' },
  { logo: '☕', bg: '#fbe9ea', name: 'Costa Coffee', sub: 'Buy 2 coffees, get 1 free' },
]

const ACTIVITY = [
  { name: 'Groceries', date: 'Sep 14', amount: '-45 QAR', emoji: '📋', bg: 'var(--color-green-bg)' },
  { name: 'Rent', date: 'Sep 1', amount: '-500 QAR', emoji: '🏠', bg: 'var(--color-purple-bg)' },
]

export default function Home({ onOpenSavings }: HomeProps) {
  return (
    <div>
      <div className="kp-topheader">
        <span className="kp-logo">kipo!</span>
        <div className="kp-header-actions">
          <button className="kp-icon-button" aria-label="Settings">
            ⚙️
          </button>
          <button className="kp-avatar" aria-label="Profile">
            🙂
          </button>
        </div>
      </div>

      <h1 style={{ fontSize: 26, marginBottom: 16 }}>Hello, Salma</h1>

      <div className="home-month-nav">
        <button aria-label="Previous month">‹</button>
        <span>September 2026</span>
        <button aria-label="Next month">›</button>
      </div>

      <div className="home-remaining-card">
        <div className="home-remaining-top">
          <div>
            <div className="home-remaining-label">Remaining</div>
            <div className="home-remaining-value">
              320 <span>QAR</span>
            </div>
            <div className="home-remaining-sub">You're on track this month.</div>
          </div>
          <button className="home-wallet-btn" onClick={onOpenSavings} aria-label="Saving Plan">
            👛
          </button>
        </div>
        <ProgressBar percent={68} color="var(--color-green)" trackColor="rgba(0,0,0,0.08)" />
        <div className="home-stats-row">
          <div className="home-stat">
            <div className="home-stat-label">Income</div>
            <div className="home-stat-value" style={{ color: 'var(--color-green)' }}>
              +1,000 QAR
            </div>
          </div>
          <div className="home-stat-divider" />
          <div className="home-stat">
            <div className="home-stat-label">Spent</div>
            <div className="home-stat-value" style={{ color: 'var(--color-red)' }}>
              -680 QAR
            </div>
          </div>
          <div className="home-stat-divider" />
          <div className="home-stat">
            <div className="home-stat-label">Saved</div>
            <div className="home-stat-value">32%</div>
          </div>
        </div>
      </div>

      <button
        className="kp-btn kp-btn-primary kp-btn-full"
        style={{ marginBottom: 8 }}
        onClick={onOpenSavings}
      >
        + Add transaction
      </button>

      <div className="home-section-title">
        <h2>Spending breakdown</h2>
        <button className="home-link">View all</button>
      </div>
      <Card className="home-breakdown-card">
        {BREAKDOWN.map((b) => (
          <div className="home-breakdown-row" key={b.name}>
            <IconBadge bg={b.bg}>{b.emoji}</IconBadge>
            <div className="home-breakdown-name">{b.name}</div>
            <div className="home-breakdown-bar">
              <ProgressBar percent={b.percent} color="var(--color-green)" thin />
            </div>
            <div className="home-breakdown-value">{b.value} QAR</div>
          </div>
        ))}
      </Card>

      <button className="home-insight-card" onClick={onOpenSavings}>
        <div className="home-insight-avatar">🙂</div>
        <div>
          <div className="home-insight-tag">KIPO INSIGHT</div>
          <div className="home-insight-title">You're off to a great start!</div>
          <div className="home-insight-sub">Biggest category: Bills</div>
        </div>
      </button>

      <div className="home-section-title">
        <h2>For you</h2>
        <button className="home-link">See all</button>
      </div>
      <div className="home-foryou-scroll">
        {FOR_YOU.map((f) => (
          <div className="home-foryou-card" style={{ background: f.bg }} key={f.name}>
            <div className="home-foryou-logo">{f.logo}</div>
            <div className="home-foryou-name">{f.name}</div>
            <div className="home-foryou-sub">{f.sub}</div>
          </div>
        ))}
      </div>

      <div className="home-section-title">
        <h2>Recent activity</h2>
        <button className="home-link">View all</button>
      </div>
      <Card style={{ padding: '4px 20px' }}>
        {ACTIVITY.map((a, i) => (
          <div
            className="home-activity-row"
            key={a.name}
            style={i > 0 ? { borderTop: '1px solid #f0efe8' } : undefined}
          >
            <IconBadge bg={a.bg}>{a.emoji}</IconBadge>
            <div>
              <div className="home-activity-name">{a.name}</div>
              <div className="home-activity-date">{a.date}</div>
            </div>
            <div className="home-activity-amount" style={{ color: 'var(--color-red)' }}>
              {a.amount}
            </div>
          </div>
        ))}
      </Card>
    </div>
  )
}
