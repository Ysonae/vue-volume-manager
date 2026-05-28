import { ref, watch, type Ref } from 'vue'

export type NameValidationState =
  | 'empty'
  | 'invalid-format'
  | 'checking'
  | 'available'
  | 'taken'
  | 'error'

export interface NameCheckApi {
  checkName(name: string): Promise<{ unique: boolean }>
}

const NAME_PATTERN = /^[a-zA-Z0-9-]+$/
const DEBOUNCE_MS = 350

export function useNameValidation(name: Ref<string>, api: NameCheckApi) {
  const state = ref<NameValidationState>('empty')
  let timer: ReturnType<typeof setTimeout> | undefined
  let requestId = 0

  watch(name, () => {
    clearTimeout(timer)
    requestId++
    const id = requestId
    const trimmed = name.value.trim()

    if (!trimmed) {
      state.value = 'empty'
      return
    }
    if (!NAME_PATTERN.test(trimmed)) {
      state.value = 'invalid-format'
      return
    }

    state.value = 'checking'
    timer = setTimeout(async () => {
      try {
        const { unique } = await api.checkName(trimmed)
        if (id !== requestId) return
        state.value = unique ? 'available' : 'taken'
      } catch {
        if (id !== requestId) return
        state.value = 'error'
      }
    }, DEBOUNCE_MS)
  })

  return { state }
}
