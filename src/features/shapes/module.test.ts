import { createShapeRounds, shapes } from './module'

describe('Vormen', () => {
  it('bevat zes unieke basisvormen', () => {
    expect(shapes).toHaveLength(6)
    expect(new Set(shapes.map((shape) => shape.id)).size).toBe(6)
  })

  it('maakt vijf geldige, deterministische quizvragen', () => {
    let seed = 7
    const random = () => {
      seed = (seed * 16807) % 2147483647
      return (seed - 1) / 2147483646
    }
    const rounds = createShapeRounds(5, random)

    expect(rounds).toHaveLength(5)
    for (const round of rounds) {
      expect(round.options).toHaveLength(3)
      expect(new Set(round.options.map((option) => option.id)).size).toBe(3)
      expect(round.options.some((option) => option.id === round.correctId)).toBe(true)
    }
  })
})
