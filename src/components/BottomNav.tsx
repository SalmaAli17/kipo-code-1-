import './components.css'

export type NavTab = 'home' | 'transactions' | 'kipo' | 'profile'

interface BottomNavProps {
  active: NavTab
  onSelect: (tab: NavTab) => void
}

export default function BottomNav({ active, onSelect }: BottomNavProps) {
  return (
    <nav className="kp-bottomnav">
      <button
        className={`kp-navitem ${active === 'home' ? 'active' : ''}`}
        onClick={() => onSelect('home')}
      >
        <span className="kp-navitem-icon">🏠</span>
        Home
      </button>
      <button
        className={`kp-navitem ${active === 'transactions' ? 'active' : ''}`}
        onClick={() => onSelect('transactions')}
      >
        <span className="kp-navitem-icon">🧾</span>
        Transactions
      </button>
      <button
        className={`kp-navitem ${active === 'kipo' ? 'active' : ''}`}
        onClick={() => onSelect('kipo')}
      >
        <span className="kp-navitem-mascot">🙂</span>
        KIPO
      </button>
      <button
        className={`kp-navitem ${active === 'profile' ? 'active' : ''}`}
        onClick={() => onSelect('profile')}
      >
        <span className="kp-navitem-icon">👤</span>
        Profile
      </button>
    </nav>
  )
}
