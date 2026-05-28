<script setup lang="ts">
import { ref } from 'vue'
import type { Volume } from './types'
import JsonPreview from './components/JsonPreview.vue'
import UnitSystemSwitcher from './components/UnitSystemSwitcher.vue'
import VolumeForm from './components/VolumeForm.vue'

const submitted = ref<Volume | null>(null)

function onSubmit(volume: Volume) {
  submitted.value = volume
}
</script>

<template>
  <main class="app">
    <header class="header">
      <h1>Volume Manager</h1>
      <UnitSystemSwitcher />
    </header>

    <div class="layout">
      <VolumeForm @submit="onSubmit" />
      <JsonPreview :value="submitted" />
    </div>
  </main>
</template>

<style scoped>
.app {
  max-width: 960px;
  margin: 0 auto;
  padding: 32px 24px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  margin-bottom: 24px;
}

h1 {
  margin: 0;
  font-size: 22px;
  font-weight: 600;
}

.layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 20px;
  align-items: start;
}

@media (max-width: 720px) {
  .layout {
    grid-template-columns: 1fr;
  }

  .header {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
