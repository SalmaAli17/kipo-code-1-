export interface CategorySpend {
  id: string
  name: string
  emoji: string
  bg: string
  /** typical monthly spend, used as the "current" baseline for plan building */
  currentMonthly: number
  /** what the user actually spent in this category last month */
  lastMonthActual: number
  /** what the user has spent so far this month */
  thisMonthActual: number
  actionLabel: string
}

export interface Recommendation {
  categoryId: string
  name: string
  emoji: string
  bg: string
  currentSpend: number
  targetSpend: number
  saveAmount: number
  actionLabel: string
}

export interface GoalPlan {
  monthlyTarget: number
  recommendations: Recommendation[]
  fasterMonthlyTarget: number
  fasterRecommendations: Recommendation[]
}

export interface Goal {
  id: string
  emoji: string
  name: string
  targetAmount: number
  savedAmount: number
  /** 'YYYY-MM' */
  targetDate: string
  createdAt: string
  /** used only for the seeded demo goal so its numbers match the product spec exactly */
  planOverride?: GoalPlan
}

export interface GoalOption {
  id: string
  emoji: string
  label: string
}

export type PlanStatus = 'on-track' | 'almost' | 'behind'
