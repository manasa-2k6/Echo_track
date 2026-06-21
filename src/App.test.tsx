import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { EcoProvider } from './context/EcoContext'
import { App } from './App'

describe('EcoTrack', () => {
  it('renders the landing page call to action', () => { render(<MemoryRouter initialEntries={['/']}><EcoProvider><App /></EcoProvider></MemoryRouter>); expect(screen.getByRole('heading', { name: /small actions/i })).toBeInTheDocument(); expect(screen.getByRole('link', { name: /calculate my footprint/i })).toHaveAttribute('href', '/onboarding') })
  it('renders accessible activity controls', () => { render(<MemoryRouter initialEntries={['/app/track']}><EcoProvider><App /></EcoProvider></MemoryRouter>); expect(screen.getByRole('heading', { name: /track what matters/i })).toBeInTheDocument(); expect(screen.getByRole('button', { name: /add activity/i })).toBeInTheDocument() })
})
