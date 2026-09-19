import Button from '../components/Button'
import PageHeader from '../components/PageHeader'
import ProgressBar from '../components/ProgressBar'
import type { Goal } from '../data/types'
import { formatMonthLabel, goalPercent } from '../data/planEngine'
import './SavingsHub.css'

interface SavingsHubProps {
  goals: Goal[]
  onSelectGoal: (id: string) => void
  onCreateGoal: () => void
  onBack: () => void
}

export default function SavingsHub({ goals, onSelectGoal, onCreateGoal, onBack }: SavingsHubProps) {
  return (
    <div>
      <PageHeader title="Saving Plan" onBack={onBack} />

      {goals.length === 0 ? (
        <EmptyState onCreateGoal={onCreateGoal} />
      ) : (
        <>
          {goals.map((goal) => {
            const percent = goalPercent(goal)
            return (
              <button className="goal-card" key={goal.id} onClick={() => onSelectGoal(goal.id)}>
                <div className="goal-card-top">
                  <span style={{ fontSize: 30 }}>{goal.emoji}</span>
                  <div style={{ flex: 1 }}>
                    <div className="goal-card-title">{goal.name}</div>
                    <div className="goal-card-amounts">
                      QAR {goal.savedAmount.toLocaleString()} / QAR {goal.targetAmount.toLocaleString()}
                    </div>
                  </div>
                  <span className="goal-card-percent">{percent}%</span>
                </div>
                <ProgressBar percent={percent} />
                <div className="goal-card-footer">
                  <span>Target: {formatMonthLabel(goal.targetDate)}</span>
                  <span>›</span>
                </div>
              </button>
            )
          })}

          <button className="create-goal-card" onClick={onCreateGoal}>
            + Create New Goal
          </button>
        </>
      )}
    </div>
  )
}

function EmptyState({ onCreateGoal }: { onCreateGoal: () => void }) {
  return (
    <div className="savings-empty">
      <div className="savings-empty-emoji">🌱</div>
      <div className="savings-empty-title">Start saving for something that matters to you.</div>
      <div className="savings-empty-sub">
        Create a goal and Kipo will build a simple plan to help you reach it.
      </div>
      <Button onClick={onCreateGoal}>Create Your First Goal</Button>
    </div>
  )
}
