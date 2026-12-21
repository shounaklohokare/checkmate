import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { INTRO_KEY, introSeen, markIntroSeen, shouldShowLanding } from './intro'

describe('first-visit rule', () => {
  beforeEach(() => { localStorage.clear() })
  afterEach(() => { vi.restoreAllMocks() })

  it('shows the landing page on a first visit', () => {
    expect(shouldShowLanding(0)).toBe(true)
  })
  it('skips it once Play was pressed', () => {
    markIntroSeen()
    expect(INTRO_KEY).toBe('checkmate-intro-v1')
    expect(localStorage.getItem(INTRO_KEY)).toBe('1')
    expect(introSeen()).toBe(true)
    expect(shouldShowLanding(0)).toBe(false)
  })
  it('skips it for players with saved progress', () => {
    expect(shouldShowLanding(3)).toBe(false)
  })
  it('keeps working when storage is blocked', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => { throw new Error('blocked') })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => { throw new Error('blocked') })
    expect(() => markIntroSeen()).not.toThrow()
    expect(introSeen()).toBe(false)
    expect(shouldShowLanding(0)).toBe(true)
  })
})
