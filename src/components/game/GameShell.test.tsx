import { fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import colorGame from '../../features/colors/module'
import { playLearningAudio } from '../../lib/audio'
import { ProgressProvider } from '../../state/ProgressContext'
import { GameShell } from './GameShell'

vi.mock('../../lib/audio', () => ({
  playLearningAudio: vi.fn(),
  speak: vi.fn(),
  stopAudio: vi.fn(),
}))

it('speaks a tapped color and plays the first quiz question once, with working replay', () => {
  localStorage.clear()
  const game = { ...colorGame, createRounds: (count = 5) => colorGame.createRounds(count, () => 0.5) }
  const firstQuestion = game.createRounds(5)[0]
  render(<MemoryRouter><ProgressProvider><GameShell game={game} /></ProgressProvider></MemoryRouter>)

  fireEvent.click(screen.getByRole('button', { name: 'Rood' }))
  expect(playLearningAudio).toHaveBeenLastCalledWith('Rood', undefined, true)

  fireEvent.click(screen.getByRole('button', { name: /Start de quiz/ }))
  expect(screen.getByRole('heading', { name: firstQuestion.prompt })).toBeInTheDocument()
  expect(playLearningAudio).toHaveBeenCalledTimes(2)
  expect(playLearningAudio).toHaveBeenLastCalledWith(firstQuestion.speech, undefined, true)

  fireEvent.click(screen.getByRole('button', { name: 'Vraag nog een keer horen' }))
  expect(playLearningAudio).toHaveBeenCalledTimes(3)
  expect(playLearningAudio).toHaveBeenLastCalledWith(firstQuestion.speech, undefined, true)
})
