import { gameManifest, loadGame } from '../data/gameManifest'
import { makeSum } from './math/module'

describe('spelcontent', () => {
  it('registreert zes unieke spellen', () => {
    expect(gameManifest).toHaveLength(6)
    expect(new Set(gameManifest.map((game) => game.id)).size).toBe(6)
  })

  it('bevat alle afgesproken leeritems', async () => {
    const games = await Promise.all(gameManifest.map((game) => loadGame(game.id)))
    const counts = Object.fromEntries(games.map((game) => [game.id, game.items.length]))
    expect(counts).toEqual({ kleuren: 12, dieren: 16, cijfers: 20, sommen: 10, alfabet: 26, vormen: 6 })
    for (const game of games) expect(game.createRounds(5, () => 0.37)).toHaveLength(5)
  })

  it('houdt honderd willekeurige sommen binnen nul tot tien', () => {
    let seed = 1
    const random = () => {
      seed = (seed * 16807) % 2147483647
      return (seed - 1) / 2147483646
    }
    for (let index = 0; index < 100; index += 1) {
      const sum = makeSum(random)
      expect(sum.answer).toBeGreaterThanOrEqual(0)
      expect(sum.answer).toBeLessThanOrEqual(10)
      expect(sum.operator === '+' ? sum.left + sum.right : sum.left - sum.right).toBe(sum.answer)
    }
  })
})
