import { CATEGORY_SPEND, TODAY } from './mockData'
import type { CategorySpend, Goal, PlanStatus, Recommendation } from './types'

export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]

export function parseYearMonth(yearMonth: string): { year: number; month: number } {
  const [y, m] = yearMonth.split('-').map(Number)
  return { year: y, month: m - 1 }
}

export function formatMonthLabel(yearMonth: string): string {
  const { year, month } = parseYearMonth(yearMonth)
  return `${MONTH_NAMES[month]} ${year}`
}

export function monthsRemaining(targetDate: string, today: Date = TODAY): number {
  const { year, month } = parseYearMonth(targetDate)
  const diff = (year - today.getFullYear()) * 12 + (month - today.getMonth())
  return Math.max(1, diff)
}

export function addMonths(yearMonth: string | Date, months: number): string {
  let year: number
  let month: number
  if (typeof yearMonth === 'string') {
    const parsed = parseYearMonth(yearMonth)
    year = parsed.year
    month = parsed.month
  } else {
    year = yearMonth.getFullYear()
    month = yearMonth.getMonth()
  }
  const total = month + months
  const newYear = year + Math.floor(total / 12)
  const newMonth = ((total % 12) + 12) % 12
  return `${newYear}-${String(newMonth + 1).padStart(2, '0')}`
}

function roundToNearest5(n: number): number {
  return Math.round(n / 5) * 5
}

export function remainingAmount(goal: Goal): number {
  return Math.max(0, goal.targetAmount - goal.savedAmount)
}

export function goalPercent(goal: Goal): number {
  if (goal.targetAmount <= 0) return 0
  return Math.min(100, Math.round((goal.savedAmount / goal.targetAmount) * 100))
}

export function computeMonthlyTarget(goal: Goal, today: Date = TODAY): number {
  if (goal.planOverride) return goal.planOverride.monthlyTarget
  const months = monthsRemaining(goal.targetDate, today)
  const remaining = remainingAmount(goal)
  if (remaining <= 0) return 0
  return Math.max(5, roundToNearest5(remaining / months))
}

/**
 * Spreads the required monthly saving across the categories with the most room to give,
 * cutting proportionally to how much the user spends there, capped so no single category
 * is asked to shrink by more than ~35%. Always sums back to exactly `target`.
 */
export function buildRecommendations(
  target: number,
  categories: CategorySpend[] = CATEGORY_SPEND,
): Recommendation[] {
  if (target <= 0) return []
  const MAX_CUT_RATIO = 0.35
  const totalSpend = categories.reduce((sum, c) => sum + c.currentMonthly, 0)
  if (totalSpend <= 0) return []

  const cuts = new Map<string, number>()
  let remainingTarget = target
  let pool = [...categories]

  // Iterative proportional allocation, respecting each category's cap.
  for (let pass = 0; pass < 4 && remainingTarget > 0 && pool.length > 0; pass++) {
    const poolSpend = pool.reduce((sum, c) => sum + c.currentMonthly, 0)
    if (poolSpend <= 0) break
    const stillOpen: CategorySpend[] = []
    let allocatedThisPass = 0
    for (const cat of pool) {
      const cap = cat.currentMonthly * MAX_CUT_RATIO
      const already = cuts.get(cat.id) ?? 0
      const share = remainingTarget * (cat.currentMonthly / poolSpend)
      const proposed = Math.min(cap, already + share)
      const delta = Math.max(0, proposed - already)
      cuts.set(cat.id, already + delta)
      allocatedThisPass += delta
      if (already + delta < cap - 0.5) stillOpen.push(cat)
    }
    remainingTarget = target - Array.from(cuts.values()).reduce((a, b) => a + b, 0)
    pool = stillOpen
    if (allocatedThisPass < 0.5) break
  }

  // Round each cut to the nearest 5 QAR.
  const rounded = categories.map((cat) => ({
    cat,
    cut: Math.min(cat.currentMonthly, Math.max(0, roundToNearest5(cuts.get(cat.id) ?? 0))),
  }))

  // Fix rounding drift so the cuts sum to exactly `target`, using whichever
  // category still has headroom (or, when giving back, cut) first.
  let drift = target - rounded.reduce((s, r) => s + r.cut, 0)
  rounded.sort((a, b) => b.cat.currentMonthly - a.cat.currentMonthly)
  for (const r of rounded) {
    if (drift === 0) break
    if (drift > 0) {
      const headroom = roundToNearest5(r.cat.currentMonthly * MAX_CUT_RATIO - r.cut)
      const take = Math.min(drift, Math.max(0, headroom))
      r.cut += take
      drift -= take
    } else {
      const give = Math.min(-drift, r.cut)
      r.cut -= give
      drift += give
    }
  }

  return rounded
    .filter((r) => r.cut > 0)
    .sort((a, b) => b.cut - a.cut)
    .map((r) => ({
      categoryId: r.cat.id,
      name: r.cat.name,
      emoji: r.cat.emoji,
      bg: r.cat.bg,
      currentSpend: r.cat.currentMonthly,
      targetSpend: r.cat.currentMonthly - r.cut,
      saveAmount: r.cut,
      actionLabel: r.cat.actionLabel,
    }))
}

export function fasterMonthlyTarget(baseTarget: number): number {
  return roundToNearest5(baseTarget * 1.3)
}

/** How much progress the user has made toward this month's target, inferred from lower spend. */
export function computeMonthProgress(
  recommendations: Recommendation[],
  categories: CategorySpend[] = CATEGORY_SPEND,
): number {
  let progress = 0
  for (const rec of recommendations) {
    const cat = categories.find((c) => c.id === rec.categoryId)
    if (!cat) continue
    progress += Math.max(0, rec.currentSpend - cat.thisMonthActual)
  }
  return Math.round(progress)
}

export function getPlanStatus(progress: number, target: number): PlanStatus {
  const gap = target - progress
  if (gap <= 0) return 'on-track'
  if (gap <= Math.max(50, target * 0.15)) return 'almost'
  return 'behind'
}

export function projectedFinishDate(goal: Goal, monthlyAmount: number, today: Date = TODAY): string {
  const remaining = remainingAmount(goal)
  if (monthlyAmount <= 0) return goal.targetDate
  const months = Math.max(1, Math.ceil(remaining / monthlyAmount))
  return addMonths(today, months)
}
