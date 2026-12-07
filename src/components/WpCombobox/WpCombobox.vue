<script setup lang="ts">
/**
 * Searchable single choice (WAI-ARIA APG "Combobox" pattern, editable combobox
 * with list autocomplete).
 *
 * - The text box filters the list as the user types (every word, any order,
 *   accents and case ignored, keywords such as aliases included). The value
 *   stays one of the options: free text is never emitted.
 * - Keyboard: ArrowDown / ArrowUp open the list and move the active option,
 *   Enter picks it, Escape closes the list (a second Escape clears the text),
 *   Tab leaves without picking.
 * - Leaving the box restores the label of the current value, or clears the
 *   value when the text was emptied (unless `required`).
 * - The list renders below the box, inside the component: no teleport, so it
 *   stays in a modal <dialog> and follows the form when it scrolls.
 */
import { computed, nextTick, ref, useId, watch } from 'vue'
import { filterOptions, type WpComboboxOption } from './filter'

export type { WpComboboxOption } from './filter'

const props = withDefaults(defineProps<{
  modelValue?:    string
  options:        WpComboboxOption[]
  label?:         string
  placeholder?:   string
  hint?:          string
  error?:         string
  disabled?:      boolean
  required?:      boolean
  /** Shown when nothing matches the typed text. */
  noResultsText?: string
  /** Prefix shown before the keyword that matched (e.g. "also known as"). */
  viaText?:       string
  /** Most options rendered at once; the user narrows the list by typing. */
  maxResults?:    number
}>(), {
  modelValue:    '',
  label:         '',
  placeholder:   '',
  hint:          '',
  error:         '',
  disabled:      false,
  required:      false,
  noResultsText: 'Aucun résultat',
  viaText:       'aussi appelé',
  maxResults:    100,
})

const emit = defineEmits<{ 'update:modelValue': [value: string] }>()

const uid = useId()
const inputId = `wp-combobox-${uid}`
const listId = `${inputId}-list`
const noteId = `${inputId}-note`

const input = ref<HTMLInputElement | null>(null)
const list = ref<HTMLElement | null>(null)
const open = ref(false)
const query = ref('')
/** True once the user typed: the list then filters on the text instead of showing everything. */
const typed = ref(false)
const active = ref(-1)

const selected = computed(() => props.options.find(o => o.value === props.modelValue) ?? null)
const selectedLabel = computed(() => selected.value?.label ?? '')

// The box shows the label of the value until the user types.
watch(selectedLabel, (label) => { if (!typed.value) query.value = label }, { immediate: true })

const matches = computed(() => filterOptions(props.options, typed.value ? query.value : ''))
const shown = computed(() => matches.value.slice(0, props.maxResults))
const truncated = computed(() => matches.value.length > shown.value.length)

const optionId = (i: number) => `${inputId}-opt-${i}`
const activeId = computed(() => (open.value && active.value >= 0 ? optionId(active.value) : undefined))

function firstEnabled(from: number, step: 1 | -1): number {
  const n = shown.value.length
  for (let k = 0, i = from; k < n; k++, i = (i + step + n) % n) {
    if (!shown.value[i]!.option.disabled) return i
  }
  return -1
}

function scrollActiveIntoView() {
  nextTick(() => {
    const el = list.value?.querySelector<HTMLElement>(`#${CSS.escape(optionId(active.value))}`)
    el?.scrollIntoView?.({ block: 'nearest' })
  })
}

function openList() {
  if (props.disabled || open.value) return
  open.value = true
  const current = shown.value.findIndex(m => m.option.value === props.modelValue)
  active.value = current >= 0 ? current : firstEnabled(0, 1)
  scrollActiveIntoView()
}

function closeList() {
  open.value = false
  active.value = -1
}

function pick(option: WpComboboxOption) {
  if (option.disabled) return
  typed.value = false
  query.value = option.label
  closeList()
  if (option.value !== props.modelValue) emit('update:modelValue', option.value)
}

/** Leaving the box: keep a real value, never free text. */
function settle() {
  closeList()
  if (typed.value && !query.value.trim() && !props.required && props.modelValue) {
    emit('update:modelValue', '')
  }
  typed.value = false
  query.value = selectedLabel.value
}

function onInput(e: Event) {
  query.value = (e.target as HTMLInputElement).value
  typed.value = true
  open.value = true
  active.value = firstEnabled(0, 1)
  scrollActiveIntoView()
}

function move(step: 1 | -1) {
  if (!open.value) { openList(); return }
  if (!shown.value.length) return
  const start = active.value < 0 ? (step === 1 ? 0 : shown.value.length - 1) : active.value + step
  active.value = firstEnabled((start + shown.value.length) % shown.value.length, step)
  scrollActiveIntoView()
}

function onKeydown(e: KeyboardEvent) {
  switch (e.key) {
    case 'ArrowDown':
      e.preventDefault()
      move(1)
      break
    case 'ArrowUp':
      e.preventDefault()
      move(-1)
      break
    case 'Enter':
      if (open.value && active.value >= 0) {
        e.preventDefault()
        pick(shown.value[active.value]!.option)
      }
      break
    case 'Escape':
      if (open.value) {
        e.preventDefault()
        closeList()
      } else if (query.value) {
        e.preventDefault()
        query.value = ''
        typed.value = true
      }
      break
    case 'Tab':
      settle()
      break
  }
}

function onBlur(e: FocusEvent) {
  // A press on the list keeps the focus (mousedown is prevented), so a blur means leaving.
  if (list.value && e.relatedTarget instanceof Node && list.value.contains(e.relatedTarget)) return
  settle()
}

// Entering the box selects its text, so typing replaces the current label instead of
// being appended to it ("Matrice 4T" + "mavic" matched nothing).
function selectText() {
  if (!typed.value) input.value?.select()
}

function toggleFromButton() {
  if (props.disabled) return
  if (open.value) closeList()
  else { input.value?.focus(); openList() }
}

const describedBy = computed(() => (props.error || props.hint ? noteId : undefined))
</script>

<template>
  <div :class="['wp-combobox', { 'wp-combobox--disabled': disabled }]">
    <label v-if="label" :for="inputId" class="wp-combobox__label">{{ label }}<span v-if="required" class="wp-combobox__req"> *</span></label>
    <div class="wp-combobox__control">
      <input
        :id="inputId"
        ref="input"
        :class="['wp-combobox__input', { 'wp-combobox__input--error': error }]"
        type="text"
        role="combobox"
        autocomplete="off"
        autocapitalize="off"
        spellcheck="false"
        aria-autocomplete="list"
        :aria-expanded="open"
        :aria-controls="listId"
        :aria-activedescendant="activeId"
        :aria-required="required || undefined"
        :aria-invalid="error ? true : undefined"
        :aria-describedby="describedBy"
        :value="query"
        :placeholder="placeholder"
        :disabled="disabled"
        @input="onInput"
        @keydown="onKeydown"
        @focus="selectText"
        @click="openList"
        @blur="onBlur"
      >
      <button
        type="button"
        class="wp-combobox__toggle"
        tabindex="-1"
        aria-hidden="true"
        :disabled="disabled"
        @mousedown.prevent
        @click="toggleFromButton"
      >
        <svg width="14" height="14" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M5 7.5 10 12.5 15 7.5" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </button>
      <ul
        v-show="open"
        :id="listId"
        ref="list"
        class="wp-combobox__list"
        role="listbox"
        :aria-label="label || undefined"
        @mousedown.prevent
      >
        <template v-for="(m, i) in shown" :key="m.option.value">
        <li
          v-if="m.option.group && m.option.group !== shown[i - 1]?.option.group"
          class="wp-combobox__group"
          role="presentation"
        >{{ m.option.group }}</li>
        <li
          :id="optionId(i)"
          role="option"
          :aria-selected="m.option.value === modelValue"
          :aria-disabled="m.option.disabled || undefined"
          :class="['wp-combobox__option', {
            'wp-combobox__option--active': i === active,
            'wp-combobox__option--selected': m.option.value === modelValue,
            'wp-combobox__option--disabled': m.option.disabled,
          }]"
          @mousemove="active = i"
          @click="pick(m.option)"
        >
          <span class="wp-combobox__option-label">{{ m.option.label }}</span>
          <span v-if="m.via" class="wp-combobox__option-hint">{{ viaText }} « {{ m.via }} »</span>
          <span v-else-if="m.option.hint" class="wp-combobox__option-hint">{{ m.option.hint }}</span>
        </li>
        </template>
        <li v-if="!shown.length" class="wp-combobox__empty" role="presentation">{{ noResultsText }}</li>
        <li v-else-if="truncated" class="wp-combobox__more" role="presentation">…</li>
      </ul>
    </div>
    <span v-if="error" :id="noteId" class="wp-combobox__error">{{ error }}</span>
    <span v-else-if="hint" :id="noteId" class="wp-combobox__hint">{{ hint }}</span>
  </div>
</template>

<style scoped>
/* Same anatomy and tokens as WpField + WpSelect, so a combobox sits next to a select unnoticed. */
.wp-combobox { display: flex; flex-direction: column; gap: 5px; }
.wp-combobox__label {
  font-family: var(--wp-font-body, 'Barlow', sans-serif);
  font-size:   0.75rem;
  font-weight: 600;
  color:       var(--wp-color-text, var(--wp-color-navy, #1B2B56));
}
.wp-combobox__req   { color: var(--wp-color-error, #ef4444); }
.wp-combobox__hint  { font-size: 0.6875rem; color: var(--wp-color-text-sub, var(--wp-color-muted, #8C95AA)); }
.wp-combobox__error { font-size: 0.6875rem; color: var(--wp-color-error, #ef4444); }

.wp-combobox__control { position: relative; }
.wp-combobox__input {
  font-family:   var(--wp-font-body, 'Barlow', sans-serif);
  font-size:     0.875rem;
  font-weight:   400;
  color:         var(--wp-color-input-text, var(--wp-color-navy, #1B2B56));
  background:    var(--wp-color-input-bg, var(--wp-color-white, #FFFFFF));
  border:        1.5px solid var(--wp-color-border, #D5D9E4);
  border-radius: var(--wp-radius-md, 8px);
  padding:       var(--wp-space-sm, 8px) 36px var(--wp-space-sm, 8px) var(--wp-space-md, 16px);
  outline:       none;
  width:         100%;
  box-sizing:    border-box;
  transition:    border-color var(--wp-transition-base, 0.2s ease), box-shadow var(--wp-transition-base, 0.2s ease);
}
.wp-combobox__input::placeholder { color: var(--wp-color-text-sub, var(--wp-color-muted, #8C95AA)); }
.wp-combobox__input:focus {
  border-color: var(--wp-color-sky, #00AAEF);
  box-shadow:   0 0 0 3px rgba(0, 170, 239, 0.15);
}
.wp-combobox__input--error {
  border-color: var(--wp-color-error, #ef4444);
  box-shadow:   0 0 0 3px rgba(239, 68, 68, 0.12);
}
.wp-combobox__input:disabled {
  background: var(--wp-color-bg, #ECEEF3);
  color:      var(--wp-color-text-sub, var(--wp-color-muted, #8C95AA));
  cursor:     not-allowed;
}
.wp-combobox__toggle {
  position: absolute; top: 0; right: 0; bottom: 0; width: 34px;
  display: inline-flex; align-items: center; justify-content: center;
  border: none; background: transparent; cursor: pointer;
  color: var(--wp-color-text-sub, var(--wp-color-muted, #8C95AA));
}
.wp-combobox__toggle:disabled { cursor: not-allowed; }

.wp-combobox__list {
  position:      absolute;
  z-index:       1100; /* above Leaflet panes (1000), below toasts */
  top:           calc(100% + 4px);
  left:          0;
  right:         0;
  max-height:    280px;
  overflow-y:    auto;
  margin:        0;
  padding:       4px 0;
  list-style:    none;
  background:    var(--wp-color-surface, var(--wp-color-white, #FFFFFF));
  border:        1px solid var(--wp-color-border, #D5D9E4);
  border-radius: var(--wp-radius-md, 8px);
  box-shadow:    var(--wp-shadow-md, 0 4px 24px rgba(27, 43, 86, 0.10));
}
.wp-combobox__option {
  display: flex; flex-direction: column; gap: 1px;
  padding: 7px var(--wp-space-md, 16px);
  cursor: pointer;
  font-family: var(--wp-font-body, 'Barlow', sans-serif);
  font-size: 0.875rem;
  color: var(--wp-color-text, var(--wp-color-navy, #1B2B56));
}
.wp-combobox__option--active { background: var(--wp-color-hover, rgba(0, 170, 239, 0.08)); }
.wp-combobox__option--selected .wp-combobox__option-label { font-weight: 600; }
.wp-combobox__option--disabled { opacity: 0.5; cursor: not-allowed; }
.wp-combobox__option-hint { font-size: 0.75rem; color: var(--wp-color-text-sub, var(--wp-color-muted, #8C95AA)); }
.wp-combobox__group {
  padding: 8px var(--wp-space-md, 16px) 4px;
  font-family: var(--wp-font-body, 'Barlow', sans-serif);
  font-size: 0.6875rem; font-weight: 600; letter-spacing: 0.04em; text-transform: uppercase;
  color: var(--wp-color-text-sub, var(--wp-color-muted, #8C95AA));
}
.wp-combobox__empty,
.wp-combobox__more {
  padding: 7px var(--wp-space-md, 16px);
  font-family: var(--wp-font-body, 'Barlow', sans-serif);
  font-size: 0.8125rem;
  color: var(--wp-color-text-sub, var(--wp-color-muted, #8C95AA));
}
</style>
