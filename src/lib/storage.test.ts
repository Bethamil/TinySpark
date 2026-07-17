import { initialProgress, readProgress, STORAGE_KEY, writeProgress } from './storage'

describe('progress storage', () => {
  it('valt veilig terug bij kapotte data', () => {
    const storage = { getItem: () => '{kapot' }
    expect(readProgress(storage)).toEqual(initialProgress)
  })

  it('valt terug bij een onbekende versie', () => {
    const storage = { getItem: () => JSON.stringify({ version: 2 }) }
    expect(readProgress(storage)).toEqual(initialProgress)
  })

  it('schrijft naar de versieerbare sleutel', () => {
    const setItem = vi.fn()
    writeProgress(initialProgress, { setItem })
    expect(setItem).toHaveBeenCalledWith(STORAGE_KEY, JSON.stringify(initialProgress))
  })
})
