<script setup lang="ts">
import type { Volume } from '../types'

defineProps<{ value: Volume | null }>()
</script>

<template>
  <aside class="preview">
    <h2 class="title">Payload</h2>
    <pre v-if="value" class="json">{{ JSON.stringify(value, null, 2) }}</pre>
    <p v-else class="placeholder">Submit the form to see the payload.</p>
  </aside>
</template>

<style scoped>
.preview {
  background: #fff;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  padding: 20px;
  min-width: 0;
}

.title {
  margin: 0 0 12px;
  font-size: 14px;
  font-weight: 600;
  color: #6b7280;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.json {
  margin: 0;
  padding: 12px;
  background: #f9fafb;
  border-radius: 6px;
  font-family: ui-monospace, Consolas, monospace;
  font-size: 13px;
  color: #111827;
  overflow-x: auto;
  white-space: pre;
}

.placeholder {
  margin: 0;
  font-size: 13px;
  color: #9ca3af;
}
</style>
