import { EMISSION_FACTORS } from '../config/emissionFactors'
import type { Activity, ActivityType, Category } from '../types'

export function calculateEmissions(type: ActivityType, amount: number): number {
  if (!Number.isFinite(amount) || amount < 0) throw new Error('Amount must be a positive number')
  return Number((amount * EMISSION_FACTORS[type].factor).toFixed(2))
}

export function categoryTotals(activities: Activity[]): Record<Category, number> {
  const totals: Record<Category, number> = { Transport: 0, 'Home Energy': 0, Food: 0, Shopping: 0, Waste: 0 }
  activities.forEach(a => { totals[a.category] += a.emissions })
  Object.keys(totals).forEach(key => { totals[key as Category] = Number(totals[key as Category].toFixed(1)) })
  return totals
}

export const totalEmissions = (activities: Activity[]) => Number(activities.reduce((sum, a) => sum + a.emissions, 0).toFixed(1))
export const sanitizeText = (value: string) => value.replace(/[<>]/g, '').trim().slice(0, 120)
