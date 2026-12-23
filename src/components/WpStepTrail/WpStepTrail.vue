<script setup lang="ts">
/**
 * The step trail of the product: numbered milestones joined by a line.
 *
 * Moved from the app on 2026-12-23 so that agri shows a case's progress the same way as an
 * intervention. It knows nothing of the business: callers say which steps exist and their state.
 *
 * Two meanings, on purpose:
 *   - progress indicator (default): the trail says where things stand, nothing is clickable;
 *   - `interactive`: a WAI-ARIA tablist, any step can be opened and states need not be monotone.
 */
import { computed, ref } from 'vue'

export type WpStepState = 'todo' | 'partial' | 'done'

export interface WpStep {
  key: string
  label: string
  /** Secondary text under the label: a count, an « optional ». */
  note?: string
  /** Absent means « not measured yet », not « nothing to do ». */
  state?: WpStepState
}

const props = withDefaults(defineProps<{
  steps: WpStep[]
  /** Named for screen readers: « steps » alone does not say of what. */
  label: string
  /** Renders a navigable tablist instead of a progress indicator. */
  interactive?: boolean
  /** Sticks the trail to the top of the long page it drives. */
  sticky?: boolean
  /** Prefix of the tab and panel ids (`<prefix>-tab-<key>`, `<prefix>-panel-<key>`). */
  idPrefix?: string
  /** When set, each tab carries `data-tour="<prefix>-<key>"` for guided tours. */
  tourPrefix?: string | null
}>(), { interactive: false, sticky: false, idPrefix: 'step', tourPrefix: null })

const active = defineModel<string>({ required: true })

const buttons = ref<HTMLButtonElement[]>([])

// A single tab offers no choice; a progress trail still shows a single step.
const visible = computed(() => !props.interactive || props.steps.length > 1)

// The number stays until the step is done, the current one included: it is the only position cue.
function badge(step: WpStep, index: number): string {
  return step.state === 'done' ? '✓' : String(index + 1)
}

function classesOf(step: WpStep, index: number) {
  return {
    'trail__step--active':  step.key === active.value,
    'trail__step--done':    step.state === 'done',
    'trail__step--partial': step.state === 'partial',
    // The line is the path walked: it takes colour when the step BEFORE it is done.
    'trail__step--linked':  index < props.steps.length - 1 && step.state === 'done',
  }
}

function onKeydown(e: KeyboardEvent, index: number) {
  const last = props.steps.length - 1
  let next = index
  if (e.key === 'ArrowRight') next = index === last ? 0 : index + 1
  else if (e.key === 'ArrowLeft') next = index === 0 ? last : index - 1
  else if (e.key === 'Home') next = 0
  else if (e.key === 'End') next = last
  else return
  e.preventDefault()
  active.value = props.steps[next]!.key
  buttons.value[next]?.focus()
}
</script>

<template>
  <!-- Two trees rather than `component :is`: roles, attributes and keyboard differ too much. -->
  <div
    v-if="interactive && visible"
    class="trail trail--interactive"
    :class="{ 'trail--sticky': sticky }"
    role="tablist"
    :aria-label="label"
  >
    <button
      v-for="(step, i) in steps"
      :id="`${idPrefix}-tab-${step.key}`"
      :key="step.key"
      ref="buttons"
      type="button"
      role="tab"
      class="trail__step"
      :class="classesOf(step, i)"
      :aria-selected="step.key === active"
      :aria-controls="`${idPrefix}-panel-${step.key}`"
      :tabindex="step.key === active ? 0 : -1"
      :data-tour="tourPrefix ? `${tourPrefix}-${step.key}` : undefined"
      @click="active = step.key"
      @keydown="onKeydown($event, i)"
    >
      <span class="trail__dot" aria-hidden="true">{{ badge(step, i) }}</span>
      <span class="trail__body">
        <span class="trail__label">{{ step.label }}</span>
        <span v-if="step.note" class="trail__note">{{ step.note }}</span>
      </span>
    </button>
  </div>

  <div v-else class="trail" :aria-label="label">
    <div
      v-for="(step, i) in steps"
      :key="step.key"
      class="trail__step"
      :class="classesOf(step, i)"
      :aria-current="step.key === active ? 'step' : undefined"
    >
      <span class="trail__dot" aria-hidden="true">{{ badge(step, i) }}</span>
      <span class="trail__body">
        <span class="trail__label">{{ step.label }}</span>
        <span v-if="step.note" class="trail__note">{{ step.note }}</span>
      </span>
    </div>
  </div>
</template>

<style scoped>
.trail {
  display: flex;
  align-items: flex-start;
  justify-content: center;
  gap: 0;
}
.trail--sticky {
  position: sticky;
  top: 0;
  z-index: 5;
  padding: 10px 0;
  margin-bottom: 16px;
  background: var(--wp-color-bg, #ECEEF3);
  border-bottom: 1px solid var(--wp-color-border, #D5D9E4);
}

.trail__step {
  position: relative;
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}

/* The line runs behind the dots, from the centre of one milestone to the next. */
.trail__step:not(:last-child)::after {
  content: '';
  position: absolute;
  top: 16px;
  left: calc(50% + 16px);
  right: calc(-50% + 16px);
  height: 1px;
  background: var(--wp-color-border, #D5D9E4);
}
.trail__step--linked::after { background: var(--wp-color-sky, #00AAEF); }

.trail__dot {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 2px solid var(--wp-color-border, #D5D9E4);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.8125rem;
  font-weight: 700;
  color: var(--wp-color-text-sub, var(--wp-color-silver, #7A7D8A));
  background: var(--wp-color-surface2, #F4F5F8);
  position: relative;
  z-index: 1;
  flex: 0 0 auto;
  transition: border-color var(--wp-transition, 150ms ease), background var(--wp-transition, 150ms ease), color var(--wp-transition, 150ms ease);
}
.trail__step--active .trail__dot  { border-color: var(--wp-color-sky, #00AAEF); color: var(--wp-color-sky, #00AAEF); }
.trail__step--partial .trail__dot { border-color: var(--wp-color-gold, #C9A84C); color: var(--wp-color-gold, #C9A84C); }
.trail__step--done .trail__dot    { border-color: var(--wp-color-sky, #00AAEF); background: var(--wp-color-sky, #00AAEF); color: #fff; }

.trail__body {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1px;
  min-width: 0;
}
.trail__label {
  font-size: 0.75rem;
  color: var(--wp-color-text-sub, var(--wp-color-silver, #7A7D8A));
  text-align: center;
  line-height: 1.2;
}
.trail__step--active .trail__label { color: var(--wp-color-text, var(--wp-color-navy, #1B2B56)); font-weight: 600; }
.trail__note {
  font-size: 0.625rem;
  font-variant-numeric: tabular-nums;
  color: var(--wp-color-text-sub, var(--wp-color-silver, #7A7D8A));
  opacity: 0.75;
  text-align: center;
}

/* The whole milestone is the target, label included: well over the 44 px of the WCAG. */
.trail--interactive .trail__step {
  padding: 10px 6px;
  border: 1px solid transparent;
  border-radius: var(--wp-radius, 10px);
  background: none;
  cursor: pointer;
  font: inherit;
  color: inherit;
  transition: background var(--wp-transition, 150ms ease), border-color var(--wp-transition, 150ms ease);
}
.trail--interactive .trail__step:not(:last-child)::after { top: 26px; }
.trail--interactive .trail__step:hover { background: var(--wp-color-hover, #EEF1F5); }
.trail--interactive .trail__step:focus-visible {
  outline: 2px solid var(--wp-color-sky, #00AAEF);
  outline-offset: 2px;
}
.trail--interactive .trail__step--active {
  background: var(--wp-color-active, #E5F6FD);
  border-color: var(--wp-color-sky, #00AAEF);
}
.trail--interactive .trail__step--active .trail__label { color: var(--wp-color-active-text, var(--wp-color-navy, #1B2B56)); }

@media print { .trail--interactive { display: none; } }
</style>
