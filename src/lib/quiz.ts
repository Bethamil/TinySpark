import type { LearningItem, QuizOption } from '../types/game'

export function shuffle<T>(items: readonly T[], random: () => number = Math.random): T[] {
  const result = [...items]
  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1))
    ;[result[index], result[swapIndex]] = [result[swapIndex], result[index]]
  }
  return result
}

export function makeOptions(
  items: readonly LearningItem[],
  correct: LearningItem,
  random: () => number = Math.random,
  amount = 3,
): QuizOption[] {
  const alternatives = shuffle(
    items.filter((item) => item.id !== correct.id),
    random,
  ).slice(0, amount - 1)

  return shuffle(
    [correct, ...alternatives].map(({ id, label, visual }) => ({ id, label, visual })),
    random,
  )
}

export function takeRounds<T>(items: readonly T[], count: number, random: () => number): T[] {
  if (items.length === 0 || count <= 0) return []
  const rounds: T[] = []
  while (rounds.length < count) rounds.push(...shuffle(items, random))
  return rounds.slice(0, count)
}

export function scoreToStars(score: number): number {
  if (score >= 5) return 3
  if (score >= 4) return 2
  if (score >= 3) return 1
  return 0
}
