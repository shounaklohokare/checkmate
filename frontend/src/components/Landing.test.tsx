import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import Landing from './Landing'

// jsdom has no ResizeObserver, which react-chessboard needs: a stub that exposes the options under test.
vi.mock('react-chessboard', async () => {
  const { createElement } = await import('react')
  return {
    Chessboard: ({ options }: { options: { position: string; allowDragging: boolean } }) =>
      createElement('div', { 'data-testid': 'board', 'data-position': options.position, 'data-dragging': String(options.allowDragging) }),
  }
})

afterEach(cleanup)

describe('Landing', () => {
  it("introduces the app and plays today's puzzle", () => {
    const onPlay = vi.fn()
    render(<Landing onPlay={onPlay} />)
    expect(screen.getByRole('heading', { level: 1, name: 'Find the checkmate.' })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: "Play today's puzzle" }))
    expect(onPlay).toHaveBeenCalledTimes(1)
  })
  it('shows a real mate in 1 that cannot be played', () => {
    render(<Landing onPlay={vi.fn()} />)
    const board = screen.getByTestId('board')
    expect(board.dataset.position).toBe('r5k1/2p2ppp/8/p1PQ4/8/2q5/5PPP/4R1K1 w - - 0 25')
    expect(board.dataset.dragging).toBe('false')
    expect(board.closest('[inert]')).not.toBeNull()
    expect(screen.getByText('White to mate in 1')).toBeTruthy()
  })
  it('names the three modes', () => {
    render(<Landing onPlay={vi.fn()} />)
    for (const name of ['Daily', 'Library', 'Random']) {
      expect(screen.getByRole('heading', { level: 2, name })).toBeTruthy()
    }
  })
})
