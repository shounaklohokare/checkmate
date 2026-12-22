import { describe, it, expect, vi, beforeEach } from 'vitest'
import { act, renderHook, waitFor } from '@testing-library/react'
import { pickRandom } from '../utils/random'
import { useRandomPuzzle } from './useRandomPuzzle'
import { ALT_MATE } from '../test/fixtures'
import type { Puzzle, RandomEmpty } from '../utils/constants'

vi.mock('../utils/random', async (importOriginal) => ({
  ...(await importOriginal<typeof import('../utils/random')>()),
  pickRandom: vi.fn(),
}))
const pick = vi.mocked(pickRandom)
const A = { ...ALT_MATE, id: 'A' }, B = { ...ALT_MATE, id: 'B' }

describe('useRandomPuzzle', () => {
  beforeEach(() => pick.mockReset())

  it('does not deal on mount', () => {
    const { result } = renderHook(() => useRandomPuzzle(new Set()))
    expect(pick).not.toHaveBeenCalled()
    expect(result.current.puzzle).toBeNull()
    expect(result.current.loading).toBe(false)
  })

  it('deals from the whole catalogue by default', async () => {
    pick.mockResolvedValue(A)
    const { result } = renderHook(() => useRandomPuzzle(new Set()))
    act(() => result.current.deal())
    await waitFor(() => expect(result.current.puzzle?.id).toBe('A'))
    expect(pick.mock.calls[0][0]).toEqual({})
    expect(result.current.loading).toBe(false)
    expect(result.current.empty).toBeNull()
  })

  it('changes the difficulty without dealing; the next deal uses it', async () => {
    pick.mockResolvedValue(A)
    const { result } = renderHook(() => useRandomPuzzle(new Set()))
    act(() => result.current.setDifficulty('Hard'))
    expect(result.current.difficulty).toBe('Hard')
    expect(result.current.loading).toBe(false)
    expect(pick).not.toHaveBeenCalled()

    act(() => result.current.deal())
    await waitFor(() => expect(result.current.puzzle?.id).toBe('A'))
    expect(pick.mock.calls[0][0]).toEqual({ difficulty: 'Hard' })
  })

  it('opens Custom on the numbers of the difficulty it replaces', () => {
    const { result } = renderHook(() => useRandomPuzzle(new Set()))
    act(() => result.current.setDifficulty('Custom'))
    expect([result.current.minRating, result.current.maxRating]).toEqual(['800', '2569'])

    act(() => result.current.setDifficulty('Medium'))
    act(() => result.current.setDifficulty('Custom'))
    expect([result.current.minRating, result.current.maxRating]).toEqual(['1500', '1999'])
  })

  it('keeps a typed range when Custom is left and picked again', () => {
    const { result } = renderHook(() => useRandomPuzzle(new Set()))
    act(() => result.current.setDifficulty('Custom'))
    act(() => result.current.setMinRating('1200'))
    act(() => result.current.setMaxRating('1600'))
    act(() => result.current.setDifficulty('Easy'))
    act(() => result.current.setDifficulty('Custom'))
    expect([result.current.minRating, result.current.maxRating]).toEqual(['1200', '1600'])
  })

  it('deals from the typed range in Custom, but not while typing', async () => {
    pick.mockResolvedValue(A)
    const { result } = renderHook(() => useRandomPuzzle(new Set()))
    act(() => result.current.setDifficulty('Custom'))
    act(() => result.current.setMinRating('1200'))
    act(() => result.current.setMaxRating(''))
    expect(result.current.difficulty).toBe('Custom')
    expect(pick).not.toHaveBeenCalled()

    act(() => result.current.deal())
    await waitFor(() => expect(result.current.puzzle?.id).toBe('A'))
    expect(pick.mock.calls[0][0]).toEqual({ min_rating: 1200 })
  })

  it('skips solved puzzles and the one on the board', async () => {
    pick.mockResolvedValue(A)
    const { result } = renderHook(() => useRandomPuzzle(new Set(['S'])))
    act(() => result.current.deal())
    await waitFor(() => expect(result.current.puzzle?.id).toBe('A'))
    act(() => result.current.deal())
    await waitFor(() => expect(pick).toHaveBeenCalledTimes(2))
    const skip = pick.mock.calls[1][1]
    expect(skip('A')).toBe(true)
    expect(skip('S')).toBe(true)
    expect(skip('Z')).toBe(false)
    await waitFor(() => expect(result.current.loading).toBe(false))
  })

  it('keeps the puzzle when a deal comes back empty, until the range changes', async () => {
    pick.mockResolvedValueOnce(A)
    const { result } = renderHook(() => useRandomPuzzle(new Set()))
    act(() => result.current.deal())
    await waitFor(() => expect(result.current.puzzle?.id).toBe('A'))

    pick.mockResolvedValueOnce('exhausted')
    act(() => result.current.deal())
    await waitFor(() => expect(result.current.empty).toBe('exhausted'))
    expect(result.current.puzzle?.id).toBe('A')

    act(() => result.current.setMaxRating('1600'))
    expect(result.current.empty).toBeNull()
  })

  it('clears an empty result when a difficulty is picked', async () => {
    pick.mockResolvedValueOnce('none')
    const { result } = renderHook(() => useRandomPuzzle(new Set()))
    act(() => result.current.deal())
    await waitFor(() => expect(result.current.empty).toBe('none'))

    act(() => result.current.setDifficulty('Easy'))
    expect(result.current.empty).toBeNull()
  })

  it('keeps the puzzle on a failed deal', async () => {
    pick.mockResolvedValueOnce(A)
    const { result } = renderHook(() => useRandomPuzzle(new Set()))
    act(() => result.current.deal())
    await waitFor(() => expect(result.current.puzzle?.id).toBe('A'))

    pick.mockRejectedValueOnce(new Error('offline'))
    act(() => result.current.deal())
    await waitFor(() => expect(result.current.error).toBe(true))
    expect(result.current.puzzle?.id).toBe('A')
    expect(result.current.loading).toBe(false)
  })

  it('drops a superseded deal', async () => {
    let resolveFirst: (p: Puzzle) => void = () => {}
    pick.mockReturnValueOnce(new Promise<Puzzle>((resolve) => { resolveFirst = resolve }))
    pick.mockResolvedValueOnce(B)
    const { result } = renderHook(() => useRandomPuzzle(new Set()))
    act(() => result.current.deal())
    act(() => result.current.deal())
    await waitFor(() => expect(result.current.puzzle?.id).toBe('B'))

    await act(async () => resolveFirst(A))
    expect(result.current.puzzle?.id).toBe('B')
    expect(result.current.loading).toBe(false)
  })

  it('drops a superseded deal that fails', async () => {
    let rejectFirst: (err: Error) => void = () => {}
    pick.mockReturnValueOnce(new Promise<Puzzle>((_, reject) => { rejectFirst = reject }))
    pick.mockResolvedValueOnce(B)
    const { result } = renderHook(() => useRandomPuzzle(new Set()))
    act(() => result.current.deal())
    act(() => result.current.deal())
    await waitFor(() => expect(result.current.puzzle?.id).toBe('B'))

    await act(async () => rejectFirst(new Error('offline')))
    expect(result.current.error).toBe(false)
    expect(result.current.loading).toBe(false)
  })

  it('drops a superseded deal that comes back empty', async () => {
    let resolveFirst: (r: RandomEmpty) => void = () => {}
    pick.mockReturnValueOnce(new Promise<RandomEmpty>((resolve) => { resolveFirst = resolve }))
    pick.mockResolvedValueOnce(B)
    const { result } = renderHook(() => useRandomPuzzle(new Set()))
    act(() => result.current.deal())
    act(() => result.current.deal())
    await waitFor(() => expect(result.current.puzzle?.id).toBe('B'))

    await act(async () => resolveFirst('none'))
    expect(result.current.empty).toBeNull()
    expect(result.current.loading).toBe(false)
  })

  it('drops a pending deal when a rating is typed', async () => {
    pick.mockResolvedValueOnce(A)
    const { result } = renderHook(() => useRandomPuzzle(new Set()))
    act(() => result.current.deal())
    await waitFor(() => expect(result.current.puzzle?.id).toBe('A'))

    let resolvePending: (p: Puzzle) => void = () => {}
    pick.mockReturnValueOnce(new Promise<Puzzle>((resolve) => { resolvePending = resolve }))
    act(() => result.current.deal())
    act(() => result.current.setMinRating('1200'))
    await act(async () => resolvePending(B))
    expect(result.current.puzzle?.id).toBe('A')
    expect(result.current.loading).toBe(false)
  })

  it('drops a pending deal when a difficulty is picked', async () => {
    pick.mockResolvedValueOnce(A)
    const { result } = renderHook(() => useRandomPuzzle(new Set()))
    act(() => result.current.deal())
    await waitFor(() => expect(result.current.puzzle?.id).toBe('A'))

    let resolvePending: (p: Puzzle) => void = () => {}
    pick.mockReturnValueOnce(new Promise<Puzzle>((resolve) => { resolvePending = resolve }))
    act(() => result.current.deal())
    act(() => result.current.setDifficulty('Hard'))
    await act(async () => resolvePending(B))
    expect(result.current.puzzle?.id).toBe('A')
    expect(result.current.loading).toBe(false)
  })

  it('drops a pending empty result when a rating is typed', async () => {
    pick.mockResolvedValueOnce(A)
    const { result } = renderHook(() => useRandomPuzzle(new Set()))
    act(() => result.current.deal())
    await waitFor(() => expect(result.current.puzzle?.id).toBe('A'))

    let resolvePending: (r: RandomEmpty) => void = () => {}
    pick.mockReturnValueOnce(new Promise<RandomEmpty>((resolve) => { resolvePending = resolve }))
    act(() => result.current.deal())
    act(() => result.current.setMaxRating('1600'))
    await act(async () => resolvePending('none'))
    expect(result.current.empty).toBeNull()
    expect(result.current.loading).toBe(false)
  })
})
