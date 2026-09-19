import type { CategorySpend, Goal, GoalOption } from './types'

// Fixed "today" so the prototype's numbers stay stable and match the spec's examples.
export const TODAY = new Date('2026-09-19')

export const GOAL_OPTIONS: GoalOption[] = [
  { id: 'laptop', emoji: '💻', label: 'Laptop' },
  { id: 'travel', emoji: '✈️', label: 'Travel' },
  { id: 'car', emoji: '🚗', label: 'Car' },
  { id: 'education', emoji: '🎓', label: 'Education' },
  { id: 'emergency', emoji: '🛟', label: 'Emergency Fund' },
  { id: 'other', emoji: '🎯', label: 'Other' },
]

// Shared mock "spending history" Kipo's plan engine reasons about.
export const CATEGORY_SPEND: CategorySpend[] = [
  {
    id: 'food',
    name: 'Food & Dining',
    emoji: '🍔',
    bg: 'var(--color-amber-bg)',
    currentMonthly: 650,
    lastMonthActual: 650,
    thisMonthActual: 610,
    actionLabel: 'Find Discounts',
  },
  {
    id: 'shopping',
    name: 'Shopping',
    emoji: '🛍️',
    bg: 'var(--color-purple-card)',
    currentMonthly: 420,
    lastMonthActual: 420,
    thisMonthActual: 380,
    actionLabel: 'Find Discounts',
  },
  {
    id: 'subscriptions',
    name: 'Subscriptions',
    emoji: '📱',
    bg: 'var(--color-track-soft)',
    currentMonthly: 180,
    lastMonthActual: 180,
    thisMonthActual: 160,
    actionLabel: 'Review Subscriptions',
  },
  {
    id: 'transport',
    name: 'Transport',
    emoji: '🚌',
    bg: 'var(--color-green-bg)',
    currentMonthly: 300,
    lastMonthActual: 300,
    thisMonthActual: 230,
    actionLabel: 'See Offers',
  },
]

const sharedRec = (id: string, currentSpend: number, targetSpend: number) => {
  const cat = CATEGORY_SPEND.find((c) => c.id === id)!
  return {
    categoryId: cat.id,
    name: cat.name,
    emoji: cat.emoji,
    bg: cat.bg,
    currentSpend,
    targetSpend,
    saveAmount: currentSpend - targetSpend,
    actionLabel: cat.actionLabel,
  }
}

export const INITIAL_GOALS: Goal[] = [
  {
    id: 'laptop-1',
    emoji: '💻',
    name: 'New Laptop',
    targetAmount: 4000,
    savedAmount: 1250,
    targetDate: '2027-06',
    createdAt: '2026-08-01',
    planOverride: {
      monthlyTarget: 305,
      recommendations: [
        sharedRec('food', 650, 550),
        sharedRec('shopping', 420, 350),
        sharedRec('subscriptions', 180, 150),
        sharedRec('transport', 300, 195),
      ],
      fasterMonthlyTarget: 400,
      fasterRecommendations: [
        sharedRec('food', 650, 520),
        sharedRec('shopping', 420, 320),
        sharedRec('subscriptions', 180, 140),
        sharedRec('transport', 300, 170),
      ],
    },
  },
]
