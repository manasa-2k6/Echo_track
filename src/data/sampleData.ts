import type { Activity, AppState, Recommendation } from '../types'

const today = new Date()
const dateAgo = (days: number) => { const d = new Date(today); d.setDate(d.getDate() - days); return d.toISOString().slice(0, 10) }

export const sampleActivities: Activity[] = [
  { id: 'a1', type: 'car', category: 'Transport', amount: 82, unit: 'km', date: dateAgo(1), note: 'Weekly commute', emissions: 15.74 },
  { id: 'a2', type: 'electricity', category: 'Home Energy', amount: 48, unit: 'kWh', date: dateAgo(2), note: 'Home electricity', emissions: 33.98 },
  { id: 'a3', type: 'beefMeal', category: 'Food', amount: 3, unit: 'meal', date: dateAgo(3), note: 'Meals this week', emissions: 15 },
  { id: 'a4', type: 'vegetarianMeal', category: 'Food', amount: 7, unit: 'meal', date: dateAgo(4), note: 'Plant-based meals', emissions: 4.9 },
  { id: 'a5', type: 'purchase', category: 'Shopping', amount: 18, unit: '₹100', date: dateAgo(6), note: 'Clothing and home', emissions: 6.3 },
  { id: 'a6', type: 'waste', category: 'Waste', amount: 5, unit: 'kg', date: dateAgo(7), note: 'Household waste', emissions: 2.3 },
]

export const recommendations: Recommendation[] = [
  { id: 'r1', category: 'Transport', title: 'Swap two car trips this week', description: 'Take the bus, train, cycle, or walk for two journeys under 8 km.', difficulty: 'Easy', saving: 5.8, cost: 'Save ₹250', time: '2 trips', status: 'suggested' },
  { id: 'r2', category: 'Food', title: 'Choose three plant-forward meals', description: 'Replace three beef-based meals with filling plant-based alternatives.', difficulty: 'Easy', saving: 12.9, cost: 'Save ₹180', time: '3 meals', status: 'saved' },
  { id: 'r3', category: 'Home Energy', title: 'Tune your cooling', description: 'Set the AC one degree warmer and use a fan when comfortable.', difficulty: 'Easy', saving: 7.4, cost: 'Save ₹320', time: 'This week', status: 'accepted' },
  { id: 'r4', category: 'Shopping', title: 'Try a 7-day buying pause', description: 'Save non-essential items to a list and revisit them next week.', difficulty: 'Medium', saving: 9.2, cost: 'Save ₹1,000+', time: '7 days', status: 'suggested' },
  { id: 'r5', category: 'Waste', title: 'Sort recyclables at home', description: 'Create one clearly labelled space for clean paper, metal, and plastic.', difficulty: 'Easy', saving: 2.6, cost: 'No cost', time: '10 min', status: 'suggested' },
]

export const initialState: AppState = {
  profile: { name: 'Aarav', country: 'India', householdSize: 3, transport: 'Car and metro', diet: 'Mixed', electricity: 210, shopping: 'Sometimes', waste: 'Some recycling', onboarded: false },
  activities: sampleActivities, recommendations, goal: { target: 15, period: 'monthly', baseline: 92 }, streak: 6, notifications: true, reducedMotion: false,
}
