<script setup lang="ts">
import type { UnitSystem } from '../types'
import { useUnitSystemStore } from '../stores/unitSystem'

const store = useUnitSystemStore()

const options: { value: UnitSystem; label: string }[] = [
  { value: 'decimal', label: 'Decimal (KB)' },
  { value: 'binary', label: 'Binary (KiB)' },
]
</script>

<template>
  <fieldset class="switcher">
    <legend class="legend">Unit system</legend>
    <label v-for="opt in options" :key="opt.value" class="option">
      <input
        type="radio"
        name="unit-system"
        :value="opt.value"
        :checked="store.system === opt.value"
        @change="store.system = opt.value"
      />
      {{ opt.label }}
    </label>
  </fieldset>
</template>

<style scoped>
.switcher {
  border: none;
  margin: 0;
  padding: 0;
}

.legend {
  font-size: 12px;
  font-weight: 500;
  color: #6b7280;
  margin-bottom: 6px;
  padding: 0;
}

.option {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-right: 16px;
  font-size: 13px;
  color: #374151;
  cursor: pointer;
}
</style>
