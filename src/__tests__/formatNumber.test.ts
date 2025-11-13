import { describe, expect, it } from 'vitest'

import { formatCompactNumber } from '../utils/formatNumber'

describe('formatCompactNumber', () => {
  it('returns raw numbers below one thousand', () => {
    expect(formatCompactNumber(0)).toBe('0')
    expect(formatCompactNumber(999)).toBe('999')
  })

  it('formats thousands with K suffix', () => {
    expect(formatCompactNumber(1000)).toBe('1.0K')
    expect(formatCompactNumber(12_345)).toBe('12K')
    expect(formatCompactNumber(9876)).toBe('9.9K')
  })

  it('formats millions with M suffix', () => {
    expect(formatCompactNumber(1_000_000)).toBe('1.0M')
    expect(formatCompactNumber(8_765_432)).toBe('8.8M')
    expect(formatCompactNumber(12_000_000)).toBe('12M')
  })

  it('formats billions with B suffix', () => {
    expect(formatCompactNumber(1_000_000_000)).toBe('1.0B')
    expect(formatCompactNumber(9_000_000_000)).toBe('9.0B')
  })
})


