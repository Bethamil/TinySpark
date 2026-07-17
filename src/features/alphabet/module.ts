import { makeOptions, takeRounds } from '../../lib/quiz'
import type { GameModule, LearningItem, QuizRound } from '../../types/game'

const alphabetData = [
  ['A', 'aap', '🐵'], ['B', 'bal', '⚽'], ['C', 'clown', '🤡'], ['D', 'dino', '🦕'], ['E', 'eend', '🦆'],
  ['F', 'fiets', '🚲'], ['G', 'geit', '🐐'], ['H', 'huis', '🏠'], ['I', 'ijs', '🍦'], ['J', 'jas', '🧥'],
  ['K', 'kat', '🐱'], ['L', 'leeuw', '🦁'], ['M', 'maan', '🌙'], ['N', 'neus', '👃'], ['O', 'olifant', '🐘'],
  ['P', 'peer', '🍐'], ['Q', 'quiz', '❓'], ['R', 'regenboog', '🌈'], ['S', 'ster', '⭐'], ['T', 'trein', '🚂'],
  ['U', 'uil', '🦉'], ['V', 'vis', '🐟'], ['W', 'wolk', '☁️'], ['X', 'xylofoon', '🎼'], ['Y', 'yoghurt', '🥣'], ['Z', 'zon', '☀️'],
] as const

export const letters: LearningItem[] = alphabetData.map(([letter, example, emoji]) => ({
  id: letter.toLowerCase(),
  label: letter,
  detail: `${letter.toLowerCase()} van ${example}`,
  speech: `${letter}, van ${example}`,
  visual: { kind: 'letter', value: `${letter}${letter.toLowerCase()}`, example, emoji },
}))

export function createAlphabetRounds(count = 5, random: () => number = Math.random): QuizRound[] {
  return takeRounds(letters, count, random).map((correct, index) => ({
    id: `letter-${index}-${correct.id}`,
    prompt: `Waar is de ${correct.label}?`,
    speech: `Tik op de letter ${correct.label}`,
    options: makeOptions(letters, correct, random),
    correctId: correct.id,
  }))
}

const alphabetGame: GameModule = {
  id: 'alfabet',
  title: 'Het alfabet',
  shortTitle: 'Alfabet',
  description: 'Ontdek alle letters van A tot Z.',
  emoji: '🔤',
  theme: { accent: '#f15bb5', accentDark: '#c8338e', surface: '#ffe8f5', glow: '#ffb4dc' },
  items: letters,
  createRounds: createAlphabetRounds,
}

export default alphabetGame
