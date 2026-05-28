# Volume Manager

Тестовое. Vue 3 + TS + Vite + Vitest.

## Запуск

```
npm i
npm run dev
npm test       # watch
npm run build
```

## По чему могут быть вопросы

**Стейт системы единиц** — Pinia store. Сейчас там один флаг, можно было обойтись provide/inject, но если завтра добавится что-то ещё глобальное — переезжать не придётся.

**Переключатель decimal/binary не пересчитывает значение** в инпуте, только меняет юнит в селекте по позиции (KB -> KiB и т.д.). Если бы пересчитывал, из "1 GB" получился бы "0.9313 GiB" — пользователю непонятно что это и почему.

**Size-инпут текстовый, не number.** В Vue 3 на `type="number"` v-model автоматически прогоняет значение через `Number()`, и при вводе "1." точка теряется. С `type="text" inputmode="decimal"` мобильная клавиатура остаётся цифровой, а парсинг полностью под контролем.

**Race condition в проверке имени** — через монотонный счётчик `requestId`. На каждое изменение имени инкремент, ответ API сравнивает захваченный id с текущим. Если не совпало — выкинули. AbortController не использовал потому что mock его всё равно не понимает.

**Debounce 350мс** перед вызовом API. На retry (после ошибки) debounce пропускается — юзер нажал кнопку, надо проверить сразу.

**Состояние валидации имени — discriminated union** (`empty | invalid-format | checking | available | taken | error`). Плоские флаги `isChecking`/`isError` дают невозможные комбинации, на этом легко обжечься.

**Сабмит блокируется** пока имя не в состоянии `available` или размер не > 0 или тип не выбран. Кнопка disabled через computed.

## Структура

```
src/
  api/mock.js              # из задания, подключён напрямую
  components/
    NameField.vue          # имя + асинхронная валидация
    SizeField.vue          # число + селект юнита
    TypeField.vue          # block/file
    UnitSystemSwitcher.vue # decimal/binary
    VolumeForm.vue         # сборка + submit
    JsonPreview.vue
  composables/
    useNameValidation.ts
  stores/
    unitSystem.ts
  utils/units.ts
  types.ts
```

## Тесты

`utils/units.spec.ts` — конвертация, маппинг между системами.
`composables/useNameValidation.spec.ts` — формат, debounce, race condition, ошибки, retry.

Компоненты не тестировал — там тонкие обёртки, снапшоты на NameField ничего бы не доказали.
