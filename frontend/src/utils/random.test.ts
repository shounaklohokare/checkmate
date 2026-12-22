import { describe, it, expect, vi, afterEach } from 'vitest'
import { api } from '../api'
import { ALT_MATE } from '../test/fixtures'
import { RANDOM_TRIES, pickRandom, randomParams } from './random'
import type { Puzzle } from './constants'

const p = (id: string): Puzzle => ({ ...ALT_MATE, id })

type Params = { limit?: number; offset?: number }

/** Routes api.get: /puzzles/random deals the next of `draws` (or rejects with `randomError`); /puzzles pages `list`. */
const stub = (opts: { draws?: Puzzle[]; randomError?: unknown; list?: Puzzle[] }) => {
  const draws = [...(opts.draws ?? [])]
  return vi.spyOn(api, 'get').mockImplementation((async (url: string, config?: { params?: Params }) => {
    if (url === '/puzzles/random') {
      if (opts.randomError) throw opts.randomError
      return { data: draws.shift() }
    }
    const { limit = 200, offset = 0 } = config?.params ?? {}
    const list = opts.list ?? []
    return { data: { items: list.slice(offset, offset + limit), total: list.length, limit, offset } }
  }) as unknown as typeof api.get)
}

afterEach(() => { vi.restoreAllMocks() })

describe('randomParams', () => {
  it('sends only the difficulty when one is picked, whatever the boxes hold', () => {
    expect(randomParams('Hard', '1200', '1600')).toEqual({ difficulty: 'Hard' })
  })
  it('sends nothing for All, whatever the boxes hold', () => {
    expect(randomParams('All', '1200', '1600')).toEqual({})
  })
  it('sends nothing for Custom with empty boxes', () => {
    expect(randomParams('Custom', '', '')).toEqual({})
  })
  it('sends each filled box as a whole number', () => {
    expect(randomParams('Custom', ' 1200 ', '1499.9')).toEqual({ min_rating: 1200, max_rating: 1499 })
  })
  it('ignores a box that is not a number', () => {
    expect(randomParams('Custom', 'abc', '1600')).toEqual({ max_rating: 1600 })
  })
  it('caps a huge rating at 1000000', () => {
    expect(randomParams('Custom', '1e21', '12345678901234567890')).toEqual({ min_rating: 1000000, max_rating: 1000000 })
  })
  it('raises a negative rating to 0', () => {
    expect(randomParams('Custom', '-50', '')).toEqual({ min_rating: 0 })
  })
})

describe('pickRandom', () => {
  it('returns the first draw that is not skipped', async () => {
    const get = stub({ draws: [p('A')] })
    expect(await pickRandom({ difficulty: 'Easy' }, () => false)).toEqual(p('A'))
    expect(get).toHaveBeenCalledWith('/puzzles/random', { params: { difficulty: 'Easy' } })
  })
  it('draws again when the draw is skipped', async () => {
    const get = stub({ draws: [p('S'), p('A')] })
    expect((await pickRandom({}, (id) => id === 'S')) as Puzzle).toHaveProperty('id', 'A')
    expect(get).toHaveBeenCalledTimes(2)
  })
  it('walks the list after RANDOM_TRIES skipped draws', async () => {
    const get = stub({ draws: Array(RANDOM_TRIES).fill(p('S')), list: [p('S'), p('B')] })
    expect((await pickRandom({ min_rating: 1200 }, (id) => id === 'S')) as Puzzle).toHaveProperty('id', 'B')
    expect(get).toHaveBeenCalledTimes(RANDOM_TRIES + 1)
    expect(get).toHaveBeenLastCalledWith('/puzzles', { params: { min_rating: 1200, limit: 200, offset: 0 } })
  })
  it('reports exhausted when the walk finds nothing', async () => {
    stub({ draws: Array(RANDOM_TRIES).fill(p('S')), list: [p('S')] })
    expect(await pickRandom({}, (id) => id === 'S')).toBe('exhausted')
  })
  it('reports none when the range is empty', async () => {
    const get = stub({ randomError: { response: { status: 404 } } })
    expect(await pickRandom({ min_rating: 3000 }, () => false)).toBe('none')
    expect(get).toHaveBeenCalledTimes(1)
  })
  it('propagates other errors', async () => {
    stub({ randomError: new Error('Network Error') })
    await expect(pickRandom({}, () => false)).rejects.toThrow('Network Error')
  })
})
