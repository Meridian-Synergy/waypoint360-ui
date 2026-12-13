<script setup lang="ts">
// Shared form-field chrome: label (+ required mark), default slot for the control,
// and a hint/error line. Reused by WpTextarea/WpSelect/WpRadioGroup/WpCheckbox so
// every form control shares the same anatomy as WpInput.
import { computed, useId } from 'vue'

const props = withDefaults(defineProps<{
  label?:     string
  required?:  boolean
  hint?:      string
  error?:     string
  /** Id of the control; generated when absent. */
  controlId?: string
  /** A group of controls (radios): the label names the group instead of pointing at one control. */
  group?:     boolean
}>(), {
  required: false,
  group:    false,
})

// The label must point at its control, or a screen reader announces the field without its name (WCAG 1.3.1, 4.1.2).
const autoId      = useId()
const id          = computed(() => props.controlId || autoId)
const labelId     = computed(() => `${id.value}-label`)
const noteId      = computed(() => `${id.value}-note`)
const describedBy = computed(() => (props.error || props.hint ? noteId.value : undefined))
const slotProps   = computed(() => ({
  id:          id.value,
  labelId:     props.label ? labelId.value : undefined,
  describedBy: describedBy.value,
  invalid:     !!props.error,
}))
</script>

<template>
  <div class="wp-field">
    <span v-if="label && group" :id="labelId" class="wp-field__label">{{ label }}<span v-if="required" class="wp-field__req"> *</span></span>
    <label v-else-if="label" :id="labelId" :for="id" class="wp-field__label">{{ label }}<span v-if="required" class="wp-field__req"> *</span></label>
    <slot v-bind="slotProps" />
    <span v-if="error" :id="noteId" class="wp-field__error">{{ error }}</span>
    <span v-else-if="hint" :id="noteId" class="wp-field__hint">{{ hint }}</span>
  </div>
</template>

<style scoped>
/* Theme-adaptive: consumer semantic token first (e.g. app dark theme), then DS
   token, then hardcoded value — same layering as WpStatCard so labels stay
   readable on dark surfaces. */
.wp-field { display: flex; flex-direction: column; gap: 5px; }
.wp-field__label {
  font-family: var(--wp-font-body, 'Barlow', sans-serif);
  font-size:   0.75rem;
  font-weight: 600;
  color:       var(--wp-color-text, var(--wp-color-navy, #1B2B56));
}
.wp-field__req   { color: var(--wp-color-error, #ef4444); }
.wp-field__hint  { font-size: 0.6875rem; color: var(--wp-color-text-sub, var(--wp-color-muted, #8C95AA)); }
.wp-field__error { font-size: 0.6875rem; color: var(--wp-color-error, #ef4444); }
</style>
