import { useMemo, useState } from 'react'
import Button from '../components/Button'
import Card from '../components/Card'
import ProgressBar from '../components/ProgressBar'
import StatusPill from '../components/StatusPill'
import { CATEGORY_SPEND } from '../data/mockData'
import {
  buildRecommendations,
  computeMonthProgress,
  computeMonthlyTarget,
  fasterMonthlyTarget,
  formatMonthLabel,
  getPlanStatus,
  goalPercent,
  projectedFinishDate,
  remainingAmount,
} from '../data/planEngine'
import type { Goal } from '../data/types'
import './GoalDetail.css'

interface GoalDetailProps {
  goal: Goal
  onBack: () => void
}

export default function GoalDetail({ goal, onBack }: GoalDetailProps) {
  const [mode, setMode] = useState<'standard' | 'faster'>('standard')

  const standardTarget = computeMonthlyTarget(goal)
  const standardRecs = goal.planOverride?.recommendations ?? buildRecommendations(standardTarget, CATEGORY_SPEND)

  const fasterTarget = goal.planOverride?.fasterMonthlyTarget ?? fasterMonthlyTarget(standardTarget)
  const fasterRecs = goal.planOverride?.fasterRecommendations ?? buildRecommendations(fasterTarget, CATEGORY_SPEND)

  const active = mode === 'faster' ? { target: fasterTarget, recs: fasterRecs } : { target: standardTarget, recs: standardRecs }

  const progress = useMemo(() => computeMonthProgress(active.recs, CATEGORY_SPEND), [active.recs])
  const status = getPlanStatus(progress, active.target)
  const gap = Math.max(0, active.target - progress)
  const percentComplete = goalPercent(goal)
  const remaining = remainingAmount(goal)

  const fasterFinish = useMemo(() => projectedFinishDate(goal, fasterTarget), [goal, fasterTarget])
  const goalReached = remaining <= 0

  return (
    <div>
      <div className="gd-header">
        <button className="kp-back-btn" onClick={onBack} aria-label="Back">
          ←
        </button>
        <div className="gd-header-emoji">{goal.emoji}</div>
        <h1 className="gd-header-title">{goal.name}</h1>
      </div>

      <div className="gd-hero">
        <div className="gd-hero-amounts">
          <span className="gd-hero-saved">QAR {goal.savedAmount.toLocaleString()}</span>
          <span className="gd-hero-target">/ QAR {goal.targetAmount.toLocaleString()}</span>
        </div>
        <div className="gd-hero-percent">{percentComplete}% complete</div>
        <ProgressBar percent={percentComplete} color="var(--color-green)" trackColor="rgba(255,255,255,0.6)" />
        <div className="gd-hero-stats">
          <div className="gd-hero-stat">
            <div className="gd-hero-stat-label">Target</div>
            <div className="gd-hero-stat-value">{formatMonthLabel(goal.targetDate)}</div>
          </div>
          <div className="gd-hero-stat">
            <div className="gd-hero-stat-label">Remaining</div>
            <div className="gd-hero-stat-value">QAR {remaining.toLocaleString()}</div>
          </div>
          <div className="gd-hero-stat">
            <div className="gd-hero-stat-label">Monthly target</div>
            <div className="gd-hero-stat-value">QAR {standardTarget.toLocaleString()}</div>
          </div>
        </div>
      </div>

      {goalReached ? (
        <Card style={{ textAlign: 'center', marginBottom: 18 }}>
          <div style={{ fontSize: 32, marginBottom: 8 }}>🎉</div>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, marginBottom: 4 }}>
            You've reached this goal!
          </div>
          <div style={{ color: 'var(--color-ink-soft)', fontSize: 14 }}>
            Nice work — {goal.name} is fully funded.
          </div>
        </Card>
      ) : (
        <>
          {mode === 'faster' && (
            <div className="gd-faster-banner-active">
              <span style={{ fontSize: 22 }}>⚡</span>
              <div className="gd-faster-banner-active-text">
                Faster Plan active — targeting QAR {fasterTarget}/month.
              </div>
              <button className="kp-btn kp-btn-ghost" onClick={() => setMode('standard')}>
                Use Standard
              </button>
            </div>
          )}

          <div className="gd-section-header">
            <span style={{ fontSize: 22 }}>💡</span>
            <div>
              <div className="gd-section-eyebrow">KIPO'S PLAN</div>
              <h2 className="gd-section-title">How can you reach your goal?</h2>
            </div>
          </div>

          <div className="gd-target-banner">
            <div className="gd-target-banner-label">Your monthly target</div>
            <div className="gd-target-banner-value">QAR {active.target.toLocaleString()}</div>
          </div>

          {active.recs.map((rec) => (
            <div className="gd-rec-card" style={{ background: rec.bg }} key={rec.categoryId}>
              <div className="gd-rec-top">
                <span style={{ fontSize: 24 }}>{rec.emoji}</span>
                <span className="gd-rec-name">{rec.name}</span>
                <span className="gd-rec-save">Save QAR {rec.saveAmount}/mo</span>
              </div>
              <div className="gd-rec-body">
                You currently spend <strong>QAR {rec.currentSpend}/month</strong>.
                <br />
                Try spending <strong>QAR {rec.targetSpend}</strong>.
              </div>
              <Button variant="outline" fullWidth>
                {rec.actionLabel}
              </Button>
            </div>
          ))}

          <div className="gd-total-row">
            <span>Total planned savings</span>
            <span>QAR {active.recs.reduce((s, r) => s + r.saveAmount, 0)}/month ✓</span>
          </div>

          <div className="gd-section-header">
            <span style={{ fontSize: 22 }}>📊</span>
            <h2 className="gd-section-title">Your Progress</h2>
          </div>
          <Card className="gd-progress-card" style={{ marginTop: 12 }}>
            <div className="gd-progress-row">
              <span className="gd-progress-label">Monthly saving target</span>
              <span className="gd-progress-value">QAR {active.target}</span>
            </div>
            <div className="gd-progress-row">
              <span className="gd-progress-label">Progress this month</span>
              <span className="gd-progress-fraction">
                QAR {progress} / QAR {active.target}
              </span>
            </div>
            <ProgressBar
              percent={(progress / active.target) * 100}
              color={
                status === 'on-track'
                  ? 'var(--color-ontrack)'
                  : status === 'almost'
                    ? 'var(--color-amber)'
                    : 'var(--color-red)'
              }
            />
            <div style={{ marginTop: 14 }}>
              <StatusPill status={status} />
            </div>
            <div className="gd-progress-caption">
              {status === 'on-track'
                ? `🎉 You've reached your QAR ${active.target} saving target this month.`
                : `QAR ${gap} more to stay on track.`}
            </div>
            <div className="gd-progress-note">
              Based on your lower spending in these categories this month, compared to your usual
              average — not a transfer into a savings account.
            </div>
          </Card>

          <div className="gd-faster-card">
            {mode === 'standard' ? (
              <>
                <div className="gd-faster-title">Want to reach your goal faster?</div>
                <div className="gd-faster-sub">
                  Kipo can build a more aggressive plan so you finish sooner.
                </div>
                <Button variant="secondary" onClick={() => setMode('faster')}>
                  View Faster Plan →
                </Button>
              </>
            ) : (
              <>
                <div className="gd-faster-title">Faster Plan</div>
                <div className="gd-faster-compare">
                  <div className="gd-faster-compare-item">
                    <div className="gd-faster-compare-label">STANDARD</div>
                    <div className="gd-faster-compare-value">QAR {standardTarget}</div>
                  </div>
                  <span className="gd-faster-arrow">→</span>
                  <div className="gd-faster-compare-item">
                    <div className="gd-faster-compare-label">FASTER</div>
                    <div className="gd-faster-compare-value" style={{ color: 'var(--color-green)' }}>
                      QAR {fasterTarget}
                    </div>
                  </div>
                </div>
                <div className="gd-faster-sub">
                  You could reach your goal by <strong>{formatMonthLabel(fasterFinish)}</strong> instead
                  of {formatMonthLabel(goal.targetDate)}.
                </div>
              </>
            )}
          </div>
        </>
      )}
    </div>
  )
}
