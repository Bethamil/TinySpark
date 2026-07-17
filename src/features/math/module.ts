import { shuffle } from '../../lib/quiz'
import type { GameModule, LearningItem, QuizOption, QuizRound } from '../../types/game'

const icons = ['🍎', '⭐', '🐞', '🧸', '🍓']

export interface SumProblem {
  left: number
  right: number
  operator: '+' | '−'
  answer: number
}

export function makeSum(random: () => number = Math.random): SumProblem {
  const addition = random() >= 0.5
  if (addition) {
    const left = 1 + Math.floor(random() * 8)
    const right = 1 + Math.floor(random() * (10 - left))
    return { left, right, operator: '+', answer: left + right }
  }
  const left = 2 + Math.floor(random() * 9)
  const right = 1 + Math.floor(random() * left)
  return { left, right, operator: '−', answer: left - right }
}

function makeAnswerOptions(answer: number, object: string, random: () => number): QuizOption[] {
  const values = new Set<number>([answer])
  let offset = 1
  while (values.size < 3) {
    const plus = answer + offset <= 10 ? answer + offset : answer - offset
    if (plus >= 0) values.add(plus)
    if (values.size < 3 && answer - offset >= 0) values.add(answer - offset)
    offset += 1
  }
  return shuffle([...values], random).map((value) => ({
    id: String(value),
    label: String(value),
    visual: { kind: 'number', value, object },
  }))
}

const examples: SumProblem[] = [
  { left: 1, right: 1, operator: '+', answer: 2 },
  { left: 2, right: 1, operator: '+', answer: 3 },
  { left: 2, right: 2, operator: '+', answer: 4 },
  { left: 3, right: 2, operator: '+', answer: 5 },
  { left: 4, right: 3, operator: '+', answer: 7 },
  { left: 5, right: 5, operator: '+', answer: 10 },
  { left: 3, right: 1, operator: '−', answer: 2 },
  { left: 5, right: 2, operator: '−', answer: 3 },
  { left: 7, right: 3, operator: '−', answer: 4 },
  { left: 10, right: 4, operator: '−', answer: 6 },
]

export const sums: LearningItem[] = examples.map((sum, index) => ({
  id: `som-${index}`,
  label: `${sum.left} ${sum.operator} ${sum.right} = ${sum.answer}`,
  speech: `${sum.left} ${sum.operator === '+' ? 'plus' : 'min'} ${sum.right} is ${sum.answer}`,
  visual: { kind: 'objects', left: sum.left, right: sum.right, operator: sum.operator, object: icons[index % icons.length] },
}))

export function createMathRounds(count = 5, random: () => number = Math.random): QuizRound[] {
  return Array.from({ length: count }, (_, index) => {
    const sum = makeSum(random)
    const object = icons[index % icons.length]
    return {
      id: `rekenen-${index}-${sum.left}-${sum.operator}-${sum.right}`,
      prompt: `${sum.left} ${sum.operator} ${sum.right} = ?`,
      speech: `Hoeveel is ${sum.left} ${sum.operator === '+' ? 'plus' : 'min'} ${sum.right}?`,
      options: makeAnswerOptions(sum.answer, object, random),
      correctId: String(sum.answer),
    }
  })
}

const mathGame: GameModule = {
  id: 'sommen',
  title: 'Sommetjes leren',
  shortTitle: 'Sommetjes',
  description: 'Tel erbij en haal er weer iets af.',
  emoji: '➕',
  theme: { accent: '#9b5de5', accentDark: '#7131bd', surface: '#f4eaff', glow: '#dfbfff' },
  items: sums,
  createRounds: createMathRounds,
}

export default mathGame
