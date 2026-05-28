export type VolumeType = 'block' | 'file'

export type UnitSystem = 'decimal' | 'binary'

export type DecimalUnit = 'KB' | 'MB' | 'GB'
export type BinaryUnit = 'KiB' | 'MiB' | 'GiB'
export type Unit = DecimalUnit | BinaryUnit

export interface Volume {
  name: string
  type: VolumeType
  sizeBytes: number
}
