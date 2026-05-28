<script setup lang="ts">
import type { VolumeType } from '../types'

const model = defineModel<VolumeType | null>({ required: true })

const options: { value: VolumeType; label: string }[] = [
  { value: 'block', label: 'Block' },
  { value: 'file', label: 'File' },
]
</script>

<template>
  <fieldset class="field">
    <legend class="label">Type</legend>
    <label v-for="opt in options" :key="opt.value" class="option">
      <input
        type="radio"
        name="volume-type"
        :value="opt.value"
        :checked="model === opt.value"
        @change="model = opt.value"
      />
      {{ opt.label }}
    </label>
  </fieldset>
</template>

<style scoped>
.field {
  border: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.label {
  font-weight: 500;
  color: #374151;
  padding: 0;
  margin: 0;
}

.option {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  margin-right: 16px;
  cursor: pointer;
}
</style>
