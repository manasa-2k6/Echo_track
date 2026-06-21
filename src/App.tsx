import { lazy, Suspense } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Landing } from './pages/Landing'
import { Track } from './pages/Track'

const Onboarding = lazy(() => import('./pages/Onboarding').then(m => ({ default: m.Onboarding })))
const Dashboard = lazy(() => import('./pages/Dashboard').then(m => ({ default: m.Dashboard })))
const Actions = lazy(() => import('./pages/Actions').then(m => ({ default: m.Actions })))
const Goals = lazy(() => import('./pages/Goals').then(m => ({ default: m.Goals })))
const Insights = lazy(() => import('./pages/Insights').then(m => ({ default: m.Insights })))
const SettingsPage = lazy(() => import('./pages/Settings').then(m => ({ default: m.SettingsPage })))

export function App() { return <Suspense fallback={<div role="status">Growing your dashboard…</div>}><Routes>
  <Route path="/" element={<Landing />} /><Route path="/onboarding" element={<Onboarding />} />
  <Route path="/app" element={<Layout />}><Route index element={<Dashboard />} /><Route path="track" element={<Track />} /><Route path="actions" element={<Actions />} /><Route path="goals" element={<Goals />} /><Route path="insights" element={<Insights />} /><Route path="settings" element={<SettingsPage />} /></Route>
  <Route path="*" element={<Navigate to="/" replace />} />
</Routes></Suspense> }
