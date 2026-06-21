import type { AppState } from '../types'
import { initialState } from '../data/sampleData'

const KEY = 'ecotrack-state-v1'
export const storage = {
  load(): AppState { try { const value = localStorage.getItem(KEY); return value ? { ...initialState, ...JSON.parse(value) } : initialState } catch { return initialState } },
  save(state: AppState) { try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* UI remains usable if storage is unavailable */ } },
  clear() { localStorage.removeItem(KEY) },
}
