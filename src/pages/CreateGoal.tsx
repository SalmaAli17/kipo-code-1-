import { useMemo, useState } from 'react'
import Button from '../components/Button'
import PageHeader from '../components/PageHeader'
import { GOAL_OPTIONS, TODAY } from '../data/mockData'
import { MONTH_NAMES, computeMonthlyTarget, formatMonthLabel, monthsRemaining, remainingAmount } from '../data/planEngine'
import type { Goal } from '../data/types'
import './CreateGoal.css'

interface CreateGoalProps {
  onCancel: () => void
  onCreate: (goal: Goal) => void
}

const STEP_COUNT = 3

export default function CreateGoal({ onCancel, onCreate }: CreateGoalProps) {
  const [step, setStep] = useState(1)
  const [optionId, setOptionId] = useState<string | null>(null)
  const [customName, setCustomName] = useState('')
  const [amount, setAmount] = useState('')
  const [savedSoFar] = useState('0')
  const [targetYear, setTargetYear] = useState(TODAY.getFullYear() + 1)
  const [targetMonth, setTargetMonth] = useState(TODAY.getMonth())

  const selectedOption = GOAL_OPTIONS.find((o) => o.id === optionId)
  const goalName = optionId === 'other' ? customName.trim() || 'Other' : selectedOption?.label ?? ''
  const goalEmoji = selectedOption?.emoji ?? '🎯'
  const amountNum = Number(amount) || 0
  const savedNum = Number(savedSoFar) || 0
  const targetDate = `${targetYear}-${String(targetMonth + 1).padStart(2, '0')}`

  const previewGoal: Goal | null = useMemo(() => {
    if (!goalName || amountNum <= 0) return null
    return {
      id: `goal-${Date.now()}`,
      emoji: goalEmoji,
      name: goalName,
      targetAmount: amountNum,
      savedAmount: Math.min(savedNum, amountNum),
      targetDate,
      createdAt: new Date().toISOString(),
    }
  }, [goalName, goalEmoji, amountNum, savedNum, targetDate])

  const monthlyTarget = previewGoal ? computeMonthlyTarget(previewGoal) : 0
  const months = previewGoal ? monthsRemaining(previewGoal.targetDate) : 0

  const canNext =
    (step === 1 && !!optionId && (optionId !== 'other' || customName.trim().length > 0)) ||
    (step === 2 && amountNum > 0) ||
    (step === 3 && !!previewGoal)

  function handleBack() {
    if (step === 1) onCancel()
    else setStep(step - 1)
  }

  function handleNext() {
    if (step < STEP_COUNT) setStep(step + 1)
    else if (previewGoal) onCreate(previewGoal)
  }

  const years = Array.from({ length: 11 }, (_, i) => TODAY.getFullYear() + i)

  return (
    <div>
      <PageHeader title="New Goal" onBack={handleBack} />
      <div className="cg-steps">
        {Array.from({ length: STEP_COUNT }, (_, i) => (
          <div key={i} className={`cg-step-dot ${i < step ? 'done' : ''}`} />
        ))}
      </div>

      {step === 1 && (
        <>
          <h2 className="cg-question">What are you saving for?</h2>
          <div className="cg-option-grid">
            {GOAL_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                className={`cg-option ${optionId === opt.id ? 'selected' : ''}`}
                onClick={() => setOptionId(opt.id)}
              >
                <span className="cg-option-emoji">{opt.emoji}</span>
                {opt.label}
              </button>
            ))}
          </div>
          {optionId === 'other' && (
            <input
              className="cg-custom-input"
              placeholder="Name your goal"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              autoFocus
            />
          )}
        </>
      )}

      {step === 2 && (
        <>
          <h2 className="cg-question">How much do you need?</h2>
          <div className="cg-amount-wrap">
            <span className="cg-amount-currency">QAR</span>
            <input
              className="cg-amount-input"
              type="number"
              inputMode="decimal"
              placeholder="4,000"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              autoFocus
            />
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <h2 className="cg-question">When do you want to reach your goal?</h2>
          <div className="cg-date-row">
            <select
              className="cg-date-select"
              value={targetMonth}
              onChange={(e) => setTargetMonth(Number(e.target.value))}
            >
              {MONTH_NAMES.map((m, i) => (
                <option key={m} value={i}>
                  {m}
                </option>
              ))}
            </select>
            <select
              className="cg-date-select"
              value={targetYear}
              onChange={(e) => setTargetYear(Number(e.target.value))}
            >
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          {previewGoal && (
            <div className="cg-summary-card">
              <div className="cg-summary-emoji">{goalEmoji}</div>
              <div className="cg-summary-goal-name">{goalName}</div>
              <div className="cg-summary-line">
                <span>Goal</span>
                <span>QAR {amountNum.toLocaleString()}</span>
              </div>
              <div className="cg-summary-line">
                <span>Already saved</span>
                <span>QAR {previewGoal.savedAmount.toLocaleString()}</span>
              </div>
              <div className="cg-summary-line">
                <span>Remaining</span>
                <span>QAR {remainingAmount(previewGoal).toLocaleString()}</span>
              </div>
              <div className="cg-summary-line">
                <span>Target date</span>
                <span>{formatMonthLabel(previewGoal.targetDate)}</span>
              </div>
              <div className="cg-summary-result">
                <div className="cg-summary-result-label">
                  You need to save (over {months} {months === 1 ? 'month' : 'months'})
                </div>
                <div className="cg-summary-result-value">QAR {monthlyTarget}/month</div>
              </div>
            </div>
          )}
        </>
      )}

      <Button fullWidth disabled={!canNext} onClick={handleNext}>
        {step < STEP_COUNT ? 'Continue' : "Create Goal — Kipo's Plan"}
      </Button>
    </div>
  )
}
