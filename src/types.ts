export type Category = 'Transport' | 'Home Energy' | 'Food' | 'Shopping' | 'Waste'
export type ActivityType = 'car' | 'bus' | 'train' | 'flight' | 'electricity' | 'beefMeal' | 'vegetarianMeal' | 'purchase' | 'waste'

export interface Activity { id: string; type: ActivityType; category: Category; amount: number; unit: string; date: string; note: string; emissions: number }
export interface Profile { name: string; country: string; householdSize: number; transport: string; diet: string; electricity: number; shopping: string; waste: string; onboarded: boolean }
export interface Goal { target: number; period: 'weekly' | 'monthly'; baseline: number }
export interface Recommendation { id: string; category: Category; title: string; description: string; difficulty: 'Easy' | 'Medium'; saving: number; cost: string; time: string; status: 'suggested' | 'saved' | 'accepted' | 'completed' | 'dismissed' }
export interface AppState { profile: Profile; activities: Activity[]; recommendations: Recommendation[]; goal: Goal; streak: number; notifications: boolean; reducedMotion: boolean }
