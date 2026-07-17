import { makeOptions, takeRounds } from '../../lib/quiz'
import type { GameModule, LearningItem, QuizRound } from '../../types/game'

interface ShapeItem extends LearningItem {
  article: 'de' | 'het'
}

export const shapes: ShapeItem[] = [
  { id: 'cirkel', article: 'de', label: 'Cirkel', speech: 'De cirkel', detail: 'Mooi rond', visual: { kind: 'shape', value: 'circle', color: '#ff637d', shadow: '#c93657' } },
  { id: 'vierkant', article: 'het', label: 'Vierkant', speech: 'Het vierkant', detail: 'Vier gelijke kanten', visual: { kind: 'shape', value: 'square', color: '#4f8df7', shadow: '#2c5fbd' } },
  { id: 'driehoek', article: 'de', label: 'Driehoek', speech: 'De driehoek', detail: 'Drie punten', visual: { kind: 'shape', value: 'triangle', color: '#ffc83d', shadow: '#d78b13' } },
  { id: 'rechthoek', article: 'de', label: 'Rechthoek', speech: 'De rechthoek', detail: 'Lang en stevig', visual: { kind: 'shape', value: 'rectangle', color: '#45c99b', shadow: '#238d6d' } },
  { id: 'ster', article: 'de', label: 'Ster', speech: 'De ster', detail: 'Vijf punten', visual: { kind: 'shape', value: 'star', color: '#9b6de3', shadow: '#6841a7' } },
  { id: 'hart', article: 'het', label: 'Hart', speech: 'Het hart', detail: 'Een lieve vorm', visual: { kind: 'shape', value: 'heart', color: '#f15bb5', shadow: '#b82e7f' } },
]

export function createShapeRounds(count = 5, random: () => number = Math.random): QuizRound[] {
  return takeRounds(shapes, count, random).map((correct, index) => ({
    id: `vorm-${index}-${correct.id}`,
    prompt: `Waar is ${correct.article} ${correct.label.toLowerCase()}?`,
    speech: `Tik op ${correct.article} ${correct.label.toLowerCase()}`,
    options: makeOptions(shapes, correct, random),
    correctId: correct.id,
  }))
}

const shapeGame: GameModule = {
  id: 'vormen',
  title: 'Vormen',
  shortTitle: 'Vormen',
  description: 'Ontdek zes vrolijke vormen.',
  emoji: '🔷',
  theme: { accent: '#6a8cff', accentDark: '#3f5ec4', surface: '#eef1ff', glow: '#c7d1ff' },
  items: shapes,
  createRounds: createShapeRounds,
}

export default shapeGame
