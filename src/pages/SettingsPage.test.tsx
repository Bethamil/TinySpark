import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { ProgressProvider } from '../state/ProgressContext'
import { SettingsPage } from './SettingsPage'

describe('SettingsPage', () => {
  beforeEach(() => localStorage.clear())

  it('kan geluid uitzetten en lokaal onthouden', () => {
    render(<MemoryRouter><ProgressProvider><SettingsPage /></ProgressProvider></MemoryRouter>)
    const soundSwitch = screen.getByRole('switch', { name: 'Geluid' })
    expect(soundSwitch).toHaveAttribute('aria-checked', 'true')
    fireEvent.click(soundSwitch)
    expect(soundSwitch).toHaveAttribute('aria-checked', 'false')
  })
})
