import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, createEvent, fireEvent, render, screen } from '@testing-library/react'
import RandomColumn from './RandomColumn'
import { ALT_MATE } from '../test/fixtures'
import type { RandomState } from '../utils/constants'

afterEach(cleanup)

const state = (over: Partial<RandomState> = {}): RandomState => ({
  difficulty: 'All',
  minRating: '',
  maxRating: '',
  puzzle: ALT_MATE,
  loading: false,
  error: false,
  empty: null,
  setDifficulty: vi.fn(),
  setMinRating: vi.fn(),
  setMaxRating: vi.fn(),
  deal: vi.fn(),
  ...over,
})

describe('RandomColumn', () => {
  it('deals once when the form is submitted, without reloading', () => {
    const random = state()
    render(<RandomColumn random={random} solved={false} />)
    const form = screen.getByLabelText('Lowest rating').closest('form')!
    const submit = createEvent.submit(form)
    fireEvent(form, submit)
    expect(random.deal).toHaveBeenCalledTimes(1)
    expect(submit.defaultPrevented).toBe(true)
  })
  it('labels All as Any and picks a difficulty', () => {
    const random = state()
    render(<RandomColumn random={random} solved={false} />)
    expect(screen.getByLabelText('Any')).toBeTruthy()
    fireEvent.click(screen.getByLabelText('Hard'))
    expect(random.setDifficulty).toHaveBeenCalledWith('Hard')
  })
  it('selects no difficulty while a range is typed', () => {
    const { container, rerender } = render(<RandomColumn random={state({ minRating: '1200' })} solved={false} />)
    expect(screen.getAllByRole('radio').filter((r) => (r as HTMLInputElement).checked)).toHaveLength(0)
    expect(container.querySelector('.segmented-thumb')).toBeNull()
    rerender(<RandomColumn random={state({ difficulty: 'Hard' })} solved={false} />)
    expect((screen.getByLabelText('Hard') as HTMLInputElement).checked).toBe(true)
  })
  it('clears a typed range when Any is clicked', () => {
    const random = state({ minRating: '1200' })
    render(<RandomColumn random={random} solved={false} />)
    fireEvent.click(screen.getByLabelText('Any'))
    expect(random.setDifficulty).toHaveBeenCalledWith('All')
  })
  it('passes typed ratings up', () => {
    const random = state()
    render(<RandomColumn random={random} solved={false} />)
    fireEvent.change(screen.getByLabelText('Highest rating'), { target: { value: '1600' } })
    expect(random.setMaxRating).toHaveBeenCalledWith('1600')
  })
  it('says when the range has no puzzles', () => {
    render(<RandomColumn random={state({ empty: 'none' })} solved={false} />)
    screen.getByText('No puzzles in this range.')
  })
  it('celebrates a fully solved range', () => {
    render(<RandomColumn random={state({ empty: 'exhausted' })} solved />)
    screen.getByText("You've solved every puzzle in this range.")
  })
  it('says when only the puzzle on the board is left', () => {
    render(<RandomColumn random={state({ empty: 'exhausted' })} solved={false} />)
    screen.getByText('No other unsolved puzzles in this range.')
  })
  it('offers a retry after a failed deal', () => {
    const random = state({ error: true })
    render(<RandomColumn random={random} solved={false} />)
    screen.getByText("Couldn't load a puzzle.")
    fireEvent.click(screen.getByRole('button', { name: 'Try again' }))
    expect(random.deal).toHaveBeenCalledTimes(1)
  })
  it('puts a failed deal before an empty one', () => {
    render(<RandomColumn random={state({ error: true, empty: 'none' })} solved={false} />)
    expect(screen.getByRole('status').textContent).toBe("Couldn't load a puzzle.")
  })
})
