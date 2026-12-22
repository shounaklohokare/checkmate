import { afterEach, describe, expect, it, vi } from 'vitest'
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import Landing from './Landing'

type Drop = (args: { sourceSquare: string; targetSquare: string }) => boolean

// jsdom has no ResizeObserver, which react-chessboard needs: a stub that exposes the options under test and keeps the drop handler.
const board = vi.hoisted(() => ({ drop: null as Drop | null }))
vi.mock('react-chessboard', async () => {
  const { createElement } = await import('react')
  return {
    Chessboard: ({ options }: { options: { position: string; allowDragging: boolean; onPieceDrop: Drop } }) => {
      board.drop = options.onPieceDrop
      return createElement('div', { 'data-testid': 'board', 'data-position': options.position, 'data-dragging': String(options.allowDragging) })
    },
  }
})

const FEN = 'r5k1/2p2ppp/8/p1PQ4/8/2q5/5PPP/4R1K1 w - - 0 25'

/** Drops a piece the way a drag would; returns whether the board kept the move. */
const drop = (from: string, to: string) => {
  let ok = false
  act(() => { ok = board.drop!({ sourceSquare: from, targetSquare: to }) })
  return ok
}

/** Reports a window at least 64rem wide. Without it jsdom has no matchMedia, which counts as narrower. */
const onDesktop = () => vi.stubGlobal('matchMedia', (query: string) => ({
  matches: query === '(min-width: 64rem)', media: query, addEventListener: vi.fn(), removeEventListener: vi.fn(),
}))

/** Every way into the game, top to bottom: whether each is the blue main button. */
const playButtons = () => screen.getAllByRole('button', { name: "Play today's puzzle" }).map((b) => b.classList.contains('btn-primary'))

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

describe('Landing', () => {
  it("introduces the app and plays today's puzzle", () => {
    const onPlay = vi.fn()
    render(<Landing onPlay={onPlay} />)
    expect(screen.getByRole('heading', { level: 1, name: 'Find the checkmate.' })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: "Play today's puzzle" }))
    expect(onPlay).toHaveBeenCalledTimes(1)
  })
  it('shows a real mate in 1 and says beside it how to play', () => {
    render(<Landing onPlay={vi.fn()} />)
    const board = screen.getByTestId('board')
    expect(board.dataset.position).toBe(FEN)
    expect(board.dataset.dragging).toBe('true')
    expect(board.closest('[inert]')).toBeNull()
    const figure = within(screen.getByRole('figure'))
    expect(figure.getByText('Your move. White mates in 1.')).toBeTruthy()
    expect(figure.getByText('Drag or tap a piece')).toBeTruthy()
    expect(figure.queryByRole('button')).toBeNull()
  })
  it('takes back a wrong move', () => {
    vi.useFakeTimers()
    render(<Landing onPlay={vi.fn()} />)
    expect(drop('d5', 'd8')).toBe(false)
    expect(screen.getByTestId('board').dataset.position).toBe(FEN)
    expect(screen.getByText('Not that one. Try again.')).toBeTruthy()
    act(() => { vi.advanceTimersByTime(550) })
    expect(screen.getByText('Your move. White mates in 1.')).toBeTruthy()
  })
  it('solves with Qxa8#, and the headline answers it', () => {
    render(<Landing onPlay={vi.fn()} />)
    expect(drop('d5', 'a8')).toBe(true)
    expect(screen.getByText('Checkmate!')).toBeTruthy()
    expect(screen.getByRole('heading', { level: 1, name: 'You found it.' })).toBeTruthy()
    expect(screen.queryByText('Drag or tap a piece')).toBeNull()
    expect(screen.getByTestId('board').dataset.dragging).toBe('false')
  })
  it('keeps a single main button on narrow screens once solved', () => {
    const onPlay = vi.fn()
    render(<Landing onPlay={onPlay} />)
    drop('d5', 'a8')
    expect(playButtons()).toEqual([true])
    fireEvent.click(screen.getByRole('button', { name: "Play today's puzzle" }))
    expect(onPlay).toHaveBeenCalledTimes(1)
  })
  it('moves the main button beside the board on desktop once solved', () => {
    onDesktop()
    const onPlay = vi.fn()
    render(<Landing onPlay={onPlay} />)
    expect(playButtons()).toEqual([true])
    drop('d5', 'a8')
    expect(playButtons()).toEqual([false, true])
    fireEvent.click(within(screen.getByRole('figure')).getByRole('button', { name: "Play today's puzzle" }))
    expect(onPlay).toHaveBeenCalledTimes(1)
  })
  it('names the three modes', () => {
    render(<Landing onPlay={vi.fn()} />)
    for (const name of ['Daily', 'Library', 'Random']) {
      expect(screen.getByRole('heading', { level: 2, name })).toBeTruthy()
    }
  })
})
