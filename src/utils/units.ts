import type { BinaryUnit, DecimalUnit, Unit, UnitSystem } from '../types'

const MULTIPLIERS: Record<Unit, number> = {
  KB: 1_000,
  MB: 1_000 ** 2,
  GB: 1_000 ** 3,
  KiB: 1_024,
  MiB: 1_024 ** 2,
  GiB: 1_024 ** 3,
}

export const DECIMAL_UNITS: readonly DecimalUnit[] = ['KB', 'MB', 'GB']
export const BINARY_UNITS: readonly BinaryUnit[] = ['KiB', 'MiB', 'GiB']

export function unitsFor(system: UnitSystem): readonly Unit[] {
  return system === 'decimal' ? DECIMAL_UNITS : BINARY_UNITS
}

export function systemOf(unit: Unit): UnitSystem {
  return (DECIMAL_UNITS as readonly Unit[]).includes(unit) ? 'decimal' : 'binary'
}

export function toBytes(value: number, unit: Unit): number {
  return Math.round(value * MULTIPLIERS[unit])
}

// KB <-> KiB, MB <-> MiB, GB <-> GiB
export function mapUnitToSystem(unit: Unit, target: UnitSystem): Unit {
  if (systemOf(unit) === target) return unit
  const decimalIdx = DECIMAL_UNITS.indexOf(unit as DecimalUnit)
  if (decimalIdx >= 0) return BINARY_UNITS[decimalIdx]
  const binaryIdx = BINARY_UNITS.indexOf(unit as BinaryUnit)
  return DECIMAL_UNITS[binaryIdx]
}
