import { makeOptions, takeRounds } from '../../lib/quiz'
import type { GameModule, LearningItem, QuizRound } from '../../types/game'

const numberWords = ['nul', 'één', 'twee', 'drie', 'vier', 'vijf', 'zes', 'zeven', 'acht', 'negen', 'tien', 'elf', 'twaalf', 'dertien', 'veertien', 'vijftien', 'zestien', 'zeventien', 'achttien', 'negentien', 'twintig']
const objects = ['●', '★', '♥', '◆']

export const numbers: LearningItem[] = Array.from({ length: 20 }, (_, index) => {
  const value = index + 1
  return {
    id: String(value),
    label: String(value),
    detail: numberWords[value],
    speech: numberWords[value],
    visual: { kind: 'number', value, object: objects[index % objects.length] },
  }
})

export function createNumberRounds(count = 5, random: () => number = Math.random): QuizRound[] {
  return takeRounds(numbers, count, random).map((correct, index) => ({
    id: `cijfer-${index}-${correct.id}`,
    prompt: `Waar is de ${correct.label}?`,
    speech: `Tik op het cijfer ${numberWords[Number(correct.id)]}`,
    options: makeOptions(numbers, correct, random),
    correctId: correct.id,
  }))
}

const numberGame: GameModule = {
  id: 'cijfers',
  title: 'Cijfers leren',
  shortTitle: 'Cijfers',
  description: 'Tel vrolijk mee van één tot twintig.',
  emoji: '🔢',
  theme: { accent: '#4ecdc4', accentDark: '#168f91', surface: '#e4fff9', glow: '#9cffe5' },
  items: numbers,
  createRounds: createNumberRounds,
}

export default numberGame
