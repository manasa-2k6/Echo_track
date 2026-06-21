import { describe, expect, it } from 'vitest'
import { calculateEmissions, categoryTotals, sanitizeText } from './calculations'
import type { Activity } from '../types'

describe('carbon calculations', () => {
  it('calculates emissions from configurable factors', () => { expect(calculateEmissions('car', 10)).toBe(1.92); expect(calculateEmissions('electricity', 10)).toBe(7.08) })
  it('rejects invalid amounts', () => { expect(() => calculateEmissions('bus', -1)).toThrow(); expect(() => calculateEmissions('bus', Number.NaN)).toThrow() })
  it('groups activity emissions by category', () => { const activities = [{ category: 'Food', emissions: 4 }, { category: 'Food', emissions: 2.2 }, { category: 'Waste', emissions: 1 }] as Activity[]; expect(categoryTotals(activities).Food).toBe(6.2); expect(categoryTotals(activities).Waste).toBe(1) })
  it('removes unsafe markup characters', () => { expect(sanitizeText(' <script>alert</script> ')).toBe('scriptalert/script') })
})
