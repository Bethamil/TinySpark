import { fireEvent, render, screen } from '@testing-library/react'
import { LearnMode } from './LearnMode'
import type { LearningItem } from '../../types/game'

const item: LearningItem = {
  id: 'rood',
  label: 'Rood',
  visual: { kind: 'color', value: '#ef4444' },
}

describe('LearnMode', () => {
  it('speelt een leeritem en start de quiz', () => {
    const onPlay = vi.fn()
    const onStartQuiz = vi.fn()
    render(<LearnMode items={[item]} reducedMotion onPlay={onPlay} onStartQuiz={onStartQuiz} />)
    fireEvent.click(screen.getByRole('button', { name: /rood/i }))
    expect(onPlay).toHaveBeenCalledWith(item)
    fireEvent.click(screen.getByRole('button', { name: /start de quiz/i }))
    expect(onStartQuiz).toHaveBeenCalledOnce()
  })
})
