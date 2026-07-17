import { makeOptions, takeRounds } from '../../lib/quiz'
import type { GameModule, LearningItem, QuizRound } from '../../types/game'

const colors: LearningItem[] = [
  ['rood', 'Rood', '#ef4444', '#fecaca'],
  ['geel', 'Geel', '#facc15', '#fef08a'],
  ['blauw', 'Blauw', '#3b82f6', '#bfdbfe'],
  ['groen', 'Groen', '#22c55e', '#bbf7d0'],
  ['oranje', 'Oranje', '#f97316', '#fed7aa'],
  ['paars', 'Paars', '#a855f7', '#e9d5ff'],
  ['roze', 'Roze', '#ec4899', '#fbcfe8'],
  ['bruin', 'Bruin', '#92400e', '#e7c8a0'],
  ['zwart', 'Zwart', '#171717', '#d4d4d4'],
  ['wit', 'Wit', '#ffffff', '#e2e8f0'],
  ['grijs', 'Grijs', '#94a3b8', '#e2e8f0'],
  ['turquoise', 'Turquoise', '#14b8a6', '#99f6e4'],
].map(([id, label, value, accent]) => ({
  id,
  label,
  speech: label,
  visual: { kind: 'color', value, accent },
}))

export function createColorRounds(count = 5, random: () => number = Math.random): QuizRound[] {
  return takeRounds(colors, count, random).map((correct, index) => ({
    id: `kleur-${index}-${correct.id}`,
    prompt: `Waar is ${correct.label.toLowerCase()}?`,
    speech: `Tik op ${correct.label.toLowerCase()}`,
    options: makeOptions(colors, correct, random),
    correctId: correct.id,
  }))
}

const colorGame: GameModule = {
  id: 'kleuren',
  title: 'Kleuren leren',
  shortTitle: 'Kleuren',
  description: 'Ontdek twaalf vrolijke kleuren.',
  emoji: '🎨',
  theme: { accent: '#ff6b6b', accentDark: '#dd3f58', surface: '#fff0e7', glow: '#ffd166' },
  items: colors,
  createRounds: createColorRounds,
}

export default colorGame
