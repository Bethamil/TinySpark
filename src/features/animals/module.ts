import { makeOptions, takeRounds } from '../../lib/quiz'
import type { GameModule, LearningItem, QuizRound } from '../../types/game'

interface AnimalItem extends LearningItem {
  article: 'de' | 'het'
}

const animalData = [
  ['hond', 'de', 'Hond', '🐶'],
  ['kat', 'de', 'Kat', '🐱'],
  ['koe', 'de', 'Koe', '🐮'],
  ['schaap', 'het', 'Schaap', '🐑'],
  ['paard', 'het', 'Paard', '🐴'],
  ['varken', 'het', 'Varken', '🐷'],
  ['kip', 'de', 'Kip', '🐔'],
  ['eend', 'de', 'Eend', '🦆', 'eend-v2'],
  ['leeuw', 'de', 'Leeuw', '🦁'],
  ['olifant', 'de', 'Olifant', '🐘'],
  ['kikker', 'de', 'Kikker', '🐸', 'kikker-v2'],
  ['aap', 'de', 'Aap', '🐵'],
  ['vogel', 'de', 'Vogel', '🐦'],
  ['bij', 'de', 'Bij', '🐝'],
  ['uil', 'de', 'Uil', '🦉'],
  ['muis', 'de', 'Muis', '🐭', 'muis-v3'],
] as const

export const animals: AnimalItem[] = animalData.map(([id, article, label, emoji, audioId]) => ({
  id,
  article,
  label,
  speech: `Dit is een ${label.toLowerCase()}`,
  visual: { kind: 'image', src: `/animals/${id}.webp`, fallback: emoji },
  audioSrc: `/audio/animals/${audioId ?? id}.mp3`,
}))

export function createAnimalRounds(count = 5, random: () => number = Math.random): QuizRound[] {
  return takeRounds(animals, count, random).map((correct, index) => ({
    id: `dier-${index}-${correct.id}`,
    prompt: index % 2 === 0 ? 'Welk dier hoor je?' : `Waar is ${correct.article} ${correct.label.toLowerCase()}?`,
    speech: index % 2 === 0 ? 'Luister goed. Welk dier hoor je?' : `Tik op ${correct.article} ${correct.label.toLowerCase()}`,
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
