import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { BarChart3, BookOpen, CircleGauge, Leaf, Menu, Settings, Sparkles, Target, X } from 'lucide-react'
import { Logo } from './Logo'
import { useEco } from '../context/EcoContext'

const nav = [
  ['Dashboard', '/app', CircleGauge], ['Track activity', '/app/track', BarChart3], ['Recommendations', '/app/actions', Sparkles],
  ['Goals', '/app/goals', Target], ['Insights', '/app/insights', BookOpen], ['Settings', '/app/settings', Settings],
] as const

export function Layout() {
  const [open, setOpen] = useState(false)
  const { profile } = useEco()
  return <div className="app-shell">
    <a className="skip-link" href="#main">Skip to content</a>
    <aside className={`sidebar ${open ? 'open' : ''}`} aria-label="Main navigation">
      <div className="side-top"><Logo light /><button className="icon-btn mobile-only" onClick={() => setOpen(false)} aria-label="Close navigation"><X /></button></div>
      <nav>{nav.map(([label, to, Icon]) => <NavLink key={to} to={to} end={to === '/app'} onClick={() => setOpen(false)}><Icon size={19} />{label}</NavLink>)}</nav>
      <div className="planet-card"><div className="planet-icon"><Leaf /></div><strong>Every step counts</strong><p>You’ve saved 34.6 kg CO₂e so far. That’s a lovely start.</p></div>
      <div className="user-row"><span className="avatar">{profile.name?.[0] || 'E'}</span><span><strong>{profile.name || 'Eco member'}</strong><small>Personal account</small></span></div>
    </aside>
    {open && <button className="scrim" onClick={() => setOpen(false)} aria-label="Close menu" />}
    <div className="main-wrap">
      <header className="mobile-header"><button className="icon-btn" onClick={() => setOpen(true)} aria-label="Open navigation"><Menu /></button><Logo /><span className="avatar">{profile.name?.[0] || 'E'}</span></header>
      <main id="main"><Outlet /></main>
    </div>
  </div>
}
