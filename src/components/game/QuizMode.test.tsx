import { act, fireEvent, render, screen } from '@testing-library/react'
import { QuizMode } from './QuizMode'
import type { QuizRound } from '../../types/game'

const rounds: QuizRound[] = [{
  id: 'kleur-rood',
  prompt: 'Waar is rood?',
  speech: 'Tik op rood',
  correctId: 'rood',
  options: [
    { id: 'rood', label: 'Rood', visual: { kind: 'color', value: '#f00' } },
    { id: 'blauw', label: 'Blauw', visual: { kind: 'color', value: '#00f' } },
    { id: 'geel', label: 'Geel', visual: { kind: 'color', value: '#ff0' } },
  ],
}]

describe('QuizMode', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('telt alleen een goed antwoord bij de eerste poging', () => {
    const onComplete = vi.fn()
    render(<QuizMode rounds={rounds} soundEnabled={false} reducedMotion onComplete={onComplete} onRestart={vi.fn()} onLearn={vi.fn()} />)
    fireEvent.click(screen.getByRole('button', { name: 'Blauw' }))
    act(() => vi.advanceTimersByTime(300))
    fireEvent.click(screen.getByRole('button', { name: 'Rood' }))
    act(() => vi.advanceTimersByTime(400))
    expect(onComplete).toHaveBeenCalledWith(0)
    expect(screen.getByRole('dialog')).toBeInTheDocument()
  })

  it('rondt een goed antwoord af met een score', () => {
    const onComplete = vi.fn()
    render(<QuizMode rounds={rounds} soundEnabled={false} reducedMotion onComplete={onComplete} onRestart={vi.fn()} onLearn={vi.fn()} />)
    fireEvent.click(screen.getByRole('button', { name: 'Rood' }))
    act(() => vi.advanceTimersByTime(400))
    expect(onComplete).toHaveBeenCalledWith(1)
  })
})
