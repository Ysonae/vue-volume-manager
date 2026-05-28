<script setup lang="ts">
import { computed, watch } from 'vue'
import { mockApi } from '../api/mock'
import { useNameValidation } from '../composables/useNameValidation'

const nameModel = defineModel<string>({ required: true })
const validModel = defineModel<boolean>('valid', { default: false })

const { state } = useNameValidation(nameModel, mockApi)

watch(
  state,
  (s) => {
    validModel.value = s === 'available'
  },
  { immediate: true },
)

const hasError = computed(
  () =>
    state.value === 'invalid-format' ||
    state.value === 'taken' ||
    state.value === 'error',
)
</script>

<template>
  <div class="field">
    <label class="label" for="name-input">Name</label>
    <input
      id="name-input"
      v-model="nameModel"
      class="input"
      type="text"
      placeholder="my-volume"
      autocomplete="off"
      spellcheck="false"
      :aria-invalid="hasError"
    />
    <p v-if="state === 'invalid-format'" class="hint hint-error">
      Only latin letters, digits and hyphens are allowed
    </p>
    <p v-else-if="state === 'checking'" class="hint hint-info">
      Checking availability…
    </p>
    <p v-else-if="state === 'available'" class="hint hint-ok">Available</p>
    <p v-else-if="state === 'taken'" class="hint hint-error">
      Name is already taken
    </p>
    <p v-else-if="state === 'error'" class="hint hint-error">
      Couldn't check availability. Change the name to retry.
    </p>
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

.input {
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

.hint {
  margin: 0;
  font-size: 12px;
}

.hint-info {
  color: #6b7280;
}

.hint-ok {
  color: #15803d;
}

.hint-error {
  color: #dc2626;
}
</style>
