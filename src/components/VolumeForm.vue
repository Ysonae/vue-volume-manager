<script setup lang="ts">
import { computed, ref } from 'vue'
import type { Volume, VolumeType } from '../types'
import NameField from './NameField.vue'
import SizeField from './SizeField.vue'
import TypeField from './TypeField.vue'

const emit = defineEmits<{ submit: [Volume] }>()

const name = ref('')
const isNameValid = ref(false)
const type = ref<VolumeType | null>(null)
const sizeBytes = ref<number | null>(null)

const canSubmit = computed(
  () =>
    isNameValid.value &&
    type.value !== null &&
    sizeBytes.value !== null &&
    sizeBytes.value > 0,
)

function handleSubmit() {
  if (!canSubmit.value) return
  emit('submit', {
    name: name.value.trim(),
    type: type.value!,
    sizeBytes: sizeBytes.value!,
  })
}
</script>

<template>
  <form class="form" @submit.prevent="handleSubmit">
    <NameField v-model="name" v-model:valid="isNameValid" />
    <TypeField v-model="type" />
    <SizeField v-model="sizeBytes" />
    <button type="submit" class="submit" :disabled="!canSubmit">Save</button>
  </form>
</template>

<style scoped>
.form {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.submit {
  align-self: flex-start;
  padding: 9px 20px;
  font: inherit;
  font-weight: 500;
  background: #2563eb;
  color: #fff;
  border: 1px solid #2563eb;
  border-radius: 6px;
  cursor: pointer;
  transition: background 0.12s;
}

.submit:hover:not(:disabled) {
  background: #1d4ed8;
}

.submit:disabled {
  background: #d1d5db;
  border-color: #d1d5db;
  cursor: not-allowed;
}

.submit:focus-visible {
  outline: 2px solid #2563eb;
  outline-offset: 2px;
}
</style>
