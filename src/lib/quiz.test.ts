import { makeOptions, scoreToStars, shuffle, takeRounds } from './quiz'
import type { LearningItem } from '../types/game'

const items: LearningItem[] = [1, 2, 3, 4].map((value) => ({
  id: String(value), label: String(value), visual: { kind: 'number', value },
}))

describe('quiz helpers', () => {
  it('zet scores om in maximaal drie sterren', () => {
    expect([0, 1, 2, 3, 4, 5].map(scoreToStars)).toEqual([0, 0, 0, 1, 2, 3])
  })

  it('maakt drie unieke opties met het goede antwoord', () => {
    const options = makeOptions(items, items[1], () => 0.4)
    expect(options).toHaveLength(3)
    expect(new Set(options.map((option) => option.id)).size).toBe(3)
    expect(options.some((option) => option.id === '2')).toBe(true)
  })

  it('kan meer rondes maken dan de bronlijst lang is', () => {
    expect(takeRounds([1, 2], 5, () => 0.2)).toHaveLength(5)
  })

  it('verandert de invoerlijst niet tijdens het schudden', () => {
    const source = [1, 2, 3]
    shuffle(source, () => 0)
    expect(source).toEqual([1, 2, 3])
  })
})
