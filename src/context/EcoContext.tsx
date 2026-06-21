import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { EMISSION_FACTORS } from '../config/emissionFactors'
import { calculateEmissions, sanitizeText } from '../lib/calculations'
import { initialState } from '../data/sampleData'
import { storage } from '../services/storage'
import type { Activity, ActivityType, AppState, Profile, Recommendation } from '../types'

interface EcoContextValue extends AppState {
  addActivity: (type: ActivityType, amount: number, note: string, date: string) => void
  updateActivity: (activity: Activity) => void
  deleteActivity: (id: string) => void
  updateRecommendation: (id: string, status: Recommendation['status']) => void
  updateProfile: (profile: Partial<Profile>) => void
  updateSettings: (values: Partial<Pick<AppState, 'notifications' | 'reducedMotion'>>) => void
  updateGoal: (target: number, period: 'weekly' | 'monthly') => void
  reset: () => void
}

const EcoContext = createContext<EcoContextValue | null>(null)

export function EcoProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(() => storage.load())
  useEffect(() => storage.save(state), [state])

  const value = useMemo<EcoContextValue>(() => ({
    ...state,
    addActivity(type, amount, note, date) {
      const meta = EMISSION_FACTORS[type]
      const activity: Activity = { id: crypto.randomUUID(), type, amount, note: sanitizeText(note), date, unit: meta.unit, category: meta.category, emissions: calculateEmissions(type, amount) }
      setState(s => ({ ...s, activities: [activity, ...s.activities] }))
    },
    updateActivity(activity) { setState(s => ({ ...s, activities: s.activities.map(a => a.id === activity.id ? { ...activity, note: sanitizeText(activity.note), emissions: calculateEmissions(activity.type, activity.amount) } : a) })) },
    deleteActivity(id) { setState(s => ({ ...s, activities: s.activities.filter(a => a.id !== id) })) },
    updateRecommendation(id, status) { setState(s => ({ ...s, recommendations: s.recommendations.map(r => r.id === id ? { ...r, status } : r) })) },
    updateProfile(profile) { setState(s => ({ ...s, profile: { ...s.profile, ...profile, name: profile.name === undefined ? s.profile.name : sanitizeText(profile.name) } })) },
    updateSettings(values) { setState(s => ({ ...s, ...values })) },
    updateGoal(target, period) { setState(s => ({ ...s, goal: { ...s.goal, target, period } })) },
    reset() { storage.clear(); setState(initialState) },
  }), [state])

  return <EcoContext.Provider value={value}>{children}</EcoContext.Provider>
}

export function useEco() { const value = useContext(EcoContext); if (!value) throw new Error('useEco must be used inside EcoProvider'); return value }
