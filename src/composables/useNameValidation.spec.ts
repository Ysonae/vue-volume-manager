import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { effectScope, nextTick, ref } from 'vue'
import {
  useNameValidation,
  type NameCheckApi,
} from './useNameValidation'

const DEBOUNCE = 350

function setup(api: NameCheckApi) {
  const scope = effectScope()
  const name = ref('')
  const result = scope.run(() => useNameValidation(name, api))!
  return { name, ...result, stop: () => scope.stop() }
}

describe('useNameValidation', () => {
  beforeEach(() => vi.useFakeTimers())
  afterEach(() => vi.useRealTimers())

  it('starts empty', () => {
    const { state, stop } = setup({ checkName: vi.fn() })
    expect(state.value).toBe('empty')
    stop()
  })

  it('rejects invalid format without calling API', async () => {
    const api = { checkName: vi.fn() }
    const { name, state, stop } = setup(api)
    name.value = 'has space'
    await nextTick()
    expect(state.value).toBe('invalid-format')

    name.value = 'foo_bar'
    await nextTick()
    expect(state.value).toBe('invalid-format')
    expect(api.checkName).not.toHaveBeenCalled()
    stop()
  })

  it('goes to checking, then resolves based on API response', async () => {
    const api = { checkName: vi.fn().mockResolvedValue({ unique: true }) }
    const { name, state, stop } = setup(api)
    name.value = 'valid-name'
    await nextTick()
    expect(state.value).toBe('checking')
    expect(api.checkName).not.toHaveBeenCalled()

    await vi.advanceTimersByTimeAsync(DEBOUNCE)
    expect(api.checkName).toHaveBeenCalledWith('valid-name')
    expect(state.value).toBe('available')
    stop()
  })

  it('marks taken when API says not unique', async () => {
    const api = { checkName: vi.fn().mockResolvedValue({ unique: false }) }
    const { name, state, stop } = setup(api)
    name.value = 'taken-name'
    await nextTick()
    await vi.advanceTimersByTimeAsync(DEBOUNCE)
    expect(state.value).toBe('taken')
    stop()
  })

  it('debounces rapid input — only last value hits API', async () => {
    const api = { checkName: vi.fn().mockResolvedValue({ unique: true }) }
    const { name, stop } = setup(api)
    name.value = 'a'
    await nextTick()
    name.value = 'ab'
    await nextTick()
    name.value = 'abc'
    await nextTick()

    await vi.advanceTimersByTimeAsync(DEBOUNCE)
    expect(api.checkName).toHaveBeenCalledTimes(1)
    expect(api.checkName).toHaveBeenCalledWith('abc')
    stop()
  })

  it('drops stale response when name changed during in-flight check', async () => {
    let resolveFirst!: (v: { unique: boolean }) => void
    const firstPromise = new Promise<{ unique: boolean }>((r) => {
      resolveFirst = r
    })
    const api = {
      checkName: vi
        .fn()
        .mockReturnValueOnce(firstPromise)
        .mockResolvedValueOnce({ unique: false }),
    }
    const { name, state, stop } = setup(api)

    name.value = 'first'
    await nextTick()
    await vi.advanceTimersByTimeAsync(DEBOUNCE)

    name.value = 'second'
    await nextTick()
    await vi.advanceTimersByTimeAsync(DEBOUNCE)

    resolveFirst({ unique: true })
    await vi.runAllTimersAsync()
    expect(state.value).toBe('taken')
    stop()
  })

  it('sets error state when API throws', async () => {
    const api = {
      checkName: vi.fn().mockRejectedValue(new Error('boom')),
    }
    const { name, state, stop } = setup(api)
    name.value = 'oops'
    await nextTick()
    await vi.advanceTimersByTimeAsync(DEBOUNCE)
    await vi.runAllTimersAsync()
    expect(state.value).toBe('error')
    stop()
  })
})
