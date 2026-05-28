import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { UnitSystem } from '../types'

export const useUnitSystemStore = defineStore('unitSystem', () => {
  const system = ref<UnitSystem>('decimal')
  return { system }
})
