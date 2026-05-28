<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import type { Unit } from '../types'
import { useUnitSystemStore } from '../stores/unitSystem'
import { mapUnitToSystem, toBytes, unitsFor } from '../utils/units'

const model = defineModel<number | null>({ default: null })

const { system } = storeToRefs(useUnitSystemStore())

const raw = ref<string>('')
const unit = ref<Unit>(unitsFor(system.value)[0])

const availableUnits = computed(() => unitsFor(system.value))

const numericValue = computed<number | null>(() => {
  const trimmed = raw.value.trim()
  if (trimmed === '') return null
  const n = Number(trimmed)
  return Number.isFinite(n) && n >= 0 ? n : null
})

const hasInvalidInput = computed(
  () => raw.value.trim() !== '' && numericValue.value === null,
)

watch(system, (next) => {
  unit.value = mapUnitToSystem(unit.value, next)
})

watch(
  [numericValue, unit],
  ([n, u]) => {
    model.value = n === null ? null : toBytes(n, u)
  },
  { immediate: true },
)
</script>

<template>
  <div class="field">
    <label class="label" for="size-input">Size</label>
    <div class="row">
      <input
        id="size-input"
        v-model="raw"
        class="input"
        type="text"
        inputmode="decimal"
        autocomplete="off"
        placeholder="0"
        :aria-invalid="hasInvalidInput"
      />
      <select v-model="unit" class="select">
        <option v-for="u in availableUnits" :key="u" :value="u">{{ u }}</option>
      </select>
    </div>
    <p v-if="hasInvalidInput" class="error">Enter a non-negative number</p>
  </div>
</template>

<style scoped>
.field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.label {
  font-weight: 500;
  color: #374151;
}

.row {
  display: flex;
  gap: 8px;
}

.input {
  flex: 1;
  padding: 8px 10px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font: inherit;
  background: #fff;
}

.input:focus {
  outline: 2px solid #2563eb;
  outline-offset: -1px;
  border-color: transparent;
}

.input[aria-invalid='true'] {
  border-color: #dc2626;
}

.select {
  padding: 8px 10px;
  border: 1px solid #d1d5db;
  border-radius: 6px;
  font: inherit;
  background: #fff;
  min-width: 80px;
}

.select:focus {
  outline: 2px solid #2563eb;
  outline-offset: -1px;
  border-color: transparent;
}

.error {
  margin: 0;
  font-size: 12px;
  color: #dc2626;
}
</style>
