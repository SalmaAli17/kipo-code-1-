import { useState } from 'react'
import BottomNav, { type NavTab } from './components/BottomNav'
import { INITIAL_GOALS } from './data/mockData'
import type { Goal } from './data/types'
import CreateGoal from './pages/CreateGoal'
import GoalDetail from './pages/GoalDetail'
import Home from './pages/Home'
import Placeholder from './pages/Placeholder'
import SavingsHub from './pages/SavingsHub'

type View = 'tab' | 'savingsHub' | 'createGoal' | 'goalDetail'

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('home')
  const [view, setView] = useState<View>('tab')
  const [goals, setGoals] = useState<Goal[]>(INITIAL_GOALS)
  const [selectedGoalId, setSelectedGoalId] = useState<string | null>(null)

  function handleTabSelect(tab: NavTab) {
    setActiveTab(tab)
    setView('tab')
  }

  function handleCreateGoal(goal: Goal) {
    setGoals((prev) => [...prev, goal])
    setSelectedGoalId(goal.id)
    setView('goalDetail')
  }

  const selectedGoal = goals.find((g) => g.id === selectedGoalId) ?? null
  const showBottomNav = view === 'tab' || view === 'savingsHub'

  return (
    <div className="app-shell">
      <div className="screen">
        {view === 'tab' && activeTab === 'home' && (
          <Home onOpenSavings={() => setView('savingsHub')} />
        )}
        {view === 'tab' && activeTab === 'transactions' && (
          <Placeholder emoji="🧾" title="Transactions" subtitle="Your transaction history lives here." />
        )}
        {view === 'tab' && activeTab === 'kipo' && (
          <Placeholder emoji="🙂" title="Hey, I'm Kipo!" subtitle="Ask me anything about your money." />
        )}
        {view === 'tab' && activeTab === 'profile' && (
          <Placeholder emoji="👤" title="Profile" subtitle="Account settings and preferences." />
        )}

        {view === 'savingsHub' && (
          <SavingsHub
            goals={goals}
            onBack={() => setView('tab')}
            onSelectGoal={(id) => {
              setSelectedGoalId(id)
              setView('goalDetail')
            }}
            onCreateGoal={() => setView('createGoal')}
          />
        )}

        {view === 'createGoal' && (
          <CreateGoal onCancel={() => setView('savingsHub')} onCreate={handleCreateGoal} />
        )}

        {view === 'goalDetail' && selectedGoal && (
          <GoalDetail goal={selectedGoal} onBack={() => setView('savingsHub')} />
        )}
      </div>

      {showBottomNav && <BottomNav active={activeTab} onSelect={handleTabSelect} />}
    </div>
  )
}
