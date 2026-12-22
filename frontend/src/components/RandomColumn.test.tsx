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
    const form = screen.getByRole('button', { name: 'New puzzle' }).closest('form')!
    const submit = createEvent.submit(form)
    fireEvent(form, submit)
    expect(random.deal).toHaveBeenCalledTimes(1)
    expect(submit.defaultPrevented).toBe(true)
  })
  it('offers one choice, from Any to Custom', () => {
    const random = state({ difficulty: 'Medium' })
    render(<RandomColumn random={random} solved={false} />)
    const radios = screen.getAllByRole('radio') as HTMLInputElement[]
    expect(radios.map((r) => r.closest('label')!.textContent)).toEqual(['Any', 'Easy', 'Medium', 'Hard', 'Custom'])
    expect(radios.filter((r) => r.checked).map((r) => r.value)).toEqual(['Medium'])
  })
  it('picks without dealing', () => {
    const random = state()
    render(<RandomColumn random={random} solved={false} />)
    fireEvent.click(screen.getByLabelText('Hard'))
    fireEvent.click(screen.getByLabelText('Custom'))
    expect(vi.mocked(random.setDifficulty).mock.calls).toEqual([['Hard'], ['Custom']])
    expect(random.deal).not.toHaveBeenCalled()
  })
  it('makes New puzzle the main button, unless quiet', () => {
    const { rerender } = render(<RandomColumn random={state()} solved={false} />)
    const button = () => screen.getByRole('button', { name: 'New puzzle' })
    expect(button().classList.contains('btn-primary')).toBe(true)
    rerender(<RandomColumn random={state()} solved quiet />)
    expect(button().classList.contains('btn-primary')).toBe(false)
  })
  it('says which ratings the picked difficulty covers', () => {
    const { rerender } = render(<RandomColumn random={state({ difficulty: 'Medium' })} solved={false} />)
    expect(screen.getByText(/^Rated/).textContent).toBe('Rated 1500 to 1999')
    expect(screen.queryByLabelText('Lowest rating')).toBeNull()
    rerender(<RandomColumn random={state()} solved={false} />)
    expect(screen.getByText(/^Rated/).textContent).toBe('Rated 800 to 2569')
  })
  it('turns the two ratings into boxes for Custom', () => {
    const random = state({ difficulty: 'Custom', minRating: '1200' })
    render(<RandomColumn random={random} solved={false} />)
    expect((screen.getByLabelText('Lowest rating') as HTMLInputElement).value).toBe('1200')
    const highest = screen.getByLabelText('Highest rating') as HTMLInputElement
    expect(highest.placeholder).toBe('2569')
    fireEvent.change(highest, { target: { value: '1600' } })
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
