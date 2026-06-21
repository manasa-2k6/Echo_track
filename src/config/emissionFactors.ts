import type { ActivityType, Category } from '../types'

export const EMISSION_FACTORS: Record<ActivityType, { factor: number; unit: string; category: Category }> = {
  car: { factor: 0.192, unit: 'km', category: 'Transport' },
  bus: { factor: 0.105, unit: 'km', category: 'Transport' },
  train: { factor: 0.041, unit: 'km', category: 'Transport' },
  flight: { factor: 0.255, unit: 'km', category: 'Transport' },
  electricity: { factor: 0.708, unit: 'kWh', category: 'Home Energy' },
  beefMeal: { factor: 5.0, unit: 'meal', category: 'Food' },
  vegetarianMeal: { factor: 0.7, unit: 'meal', category: 'Food' },
  purchase: { factor: 0.35, unit: '₹100', category: 'Shopping' },
  waste: { factor: 0.46, unit: 'kg', category: 'Waste' },
}

export const NATIONAL_MONTHLY_AVERAGE = 158
