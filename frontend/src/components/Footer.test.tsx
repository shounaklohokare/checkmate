import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import Footer from './Footer'

afterEach(cleanup)

describe('Footer', () => {
  it('shows only the credit without onAbout', () => {
    render(<Footer />)
    expect(screen.queryByRole('button', { name: 'About' })).toBeNull()
    expect(screen.getByRole('link', { name: 'shounaklohokare' }).getAttribute('href')).toBe('https://github.com/shounaklohokare')
  })

  it('reopens the landing page from About', () => {
    const onAbout = vi.fn()
    render(<Footer onAbout={onAbout} />)
    fireEvent.click(screen.getByRole('button', { name: 'About' }))
    expect(onAbout).toHaveBeenCalledTimes(1)
  })
})
