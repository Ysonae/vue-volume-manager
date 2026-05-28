import { describe, it, expect } from 'vitest'
import {
  BINARY_UNITS,
  DECIMAL_UNITS,
  mapUnitToSystem,
  toBytes,
  unitsFor,
} from './units'

describe('toBytes', () => {
  it('converts decimal units (1000-base)', () => {
    expect(toBytes(1, 'KB')).toBe(1_000)
    expect(toBytes(1, 'MB')).toBe(1_000_000)
    expect(toBytes(1, 'GB')).toBe(1_000_000_000)
  })

  it('converts binary units (1024-base)', () => {
    expect(toBytes(1, 'KiB')).toBe(1_024)
    expect(toBytes(1, 'MiB')).toBe(1_048_576)
    expect(toBytes(1, 'GiB')).toBe(1_073_741_824)
  })

  it('handles fractional values', () => {
    expect(toBytes(1.5, 'GiB')).toBe(1_610_612_736)
    expect(toBytes(2.5, 'MB')).toBe(2_500_000)
  })

  it('rounds float noise to integer', () => {
    // 0.1 * 1024 = 102.4, must not leak as 102.40000000001
    expect(toBytes(0.1, 'KiB')).toBe(102)
    expect(Number.isInteger(toBytes(0.1, 'GiB'))).toBe(true)
  })
})

describe('unitsFor', () => {
  it('returns the right set for each system', () => {
    expect(unitsFor('decimal')).toEqual(DECIMAL_UNITS)
    expect(unitsFor('binary')).toEqual(BINARY_UNITS)
  })
})

describe('mapUnitToSystem', () => {
  it('maps by position between systems', () => {
    expect(mapUnitToSystem('KB', 'binary')).toBe('KiB')
    expect(mapUnitToSystem('MB', 'binary')).toBe('MiB')
    expect(mapUnitToSystem('GB', 'binary')).toBe('GiB')
    expect(mapUnitToSystem('KiB', 'decimal')).toBe('KB')
    expect(mapUnitToSystem('MiB', 'decimal')).toBe('MB')
    expect(mapUnitToSystem('GiB', 'decimal')).toBe('GB')
  })

  it('returns the same unit if already in target system', () => {
    expect(mapUnitToSystem('MB', 'decimal')).toBe('MB')
    expect(mapUnitToSystem('GiB', 'binary')).toBe('GiB')
  })
})
