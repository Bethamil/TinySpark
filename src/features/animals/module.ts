import { makeOptions, takeRounds } from '../../lib/quiz'
import type { GameModule, LearningItem, QuizRound } from '../../types/game'

const animalData = [
  ['hond', 'Hond', '🐶'], ['kat', 'Kat', '🐱'], ['koe', 'Koe', '🐮'], ['schaap', 'Schaap', '🐑'],
  ['paard', 'Paard', '🐴'], ['varken', 'Varken', '🐷'], ['kip', 'Kip', '🐔'], ['eend', 'Eend', '🦆', 'eend-v2'],
  ['leeuw', 'Leeuw', '🦁'], ['olifant', 'Olifant', '🐘'], ['kikker', 'Kikker', '🐸'], ['aap', 'Aap', '🐵'],
  ['vogel', 'Vogel', '🐦'], ['bij', 'Bij', '🐝'], ['uil', 'Uil', '🦉'], ['muis', 'Muis', '🐭', 'muis-v2'],
] as const

export const animals: LearningItem[] = animalData.map(([id, label, emoji, audioId]) => ({
  id,
  label,
  speech: `Dit is een ${label.toLowerCase()}`,
  visual: { kind: 'image', src: `/animals/${id}.webp`, fallback: emoji },
  audioSrc: `/audio/animals/${audioId ?? id}.mp3`,
}))

export function createAnimalRounds(count = 5, random: () => number = Math.random): QuizRound[] {
  return takeRounds(animals, count, random).map((correct, index) => ({
    id: `dier-${index}-${correct.id}`,
    prompt: index % 2 === 0 ? 'Welk dier hoor je?' : `Waar is de ${correct.label.toLowerCase()}?`,
    speech: index % 2 === 0 ? 'Luister goed. Welk dier hoor je?' : `Tik op de ${correct.label.toLowerCase()}`,
    audioSrc: index % 2 === 0 ? correct.audioSrc : undefined,
    options: makeOptions(animals, correct, random),
    correctId: correct.id,
  }))
}

const animalGame: GameModule = {
  id: 'dieren',
  title: 'Dieren leren',
  shortTitle: 'Dieren',
  description: 'Kijk, luister en raad het dier.',
  emoji: '🦁',
  theme: { accent: '#ff9f43', accentDark: '#df6f19', surface: '#fff4cf', glow: '#ffe66d' },
  items: animals,
  createRounds: createAnimalRounds,
}

export default animalGame
