<script setup lang="ts">
/**
 * Accessible tooltip (WAI-ARIA APG "Tooltip" pattern, WCAG 2.2 SC 1.4.13).
 *
 * - Describes its trigger: `role="tooltip"` + `aria-describedby` on the element
 *   that takes focus.
 * - Opens on hover (after `openDelay`), on keyboard focus (immediately) and on a
 *   touch tap (toggle). Closes when the pointer has left both the trigger AND the
 *   bubble (after `closeDelay`, so the bubble can be hovered), on focus loss, on
 *   Escape, on a press outside, and when the trigger scrolls out of view.
 * - Never holds interactive content: a link or a button belongs in a dialog.
 *
 * The bubble is always in the DOM (hidden with `v-show` while closed) so the id
 * referenced by `aria-describedby` always resolves. A hidden element referenced
 * directly by `aria-describedby` still provides the accessible description
 * (accname spec, step 2A), so screen readers read it on focus even when it is
 * not displayed.
 *
 * It is teleported to `body` (escapes `overflow: hidden` containers such as
 * tables), or to the closest `<dialog>` ancestor: an open modal `<dialog>` sits
 * in the browser's top layer, above any z-index, so a bubble left in `body`
 * would be drawn under it.
 */
import { computed, nextTick, onBeforeUnmount, onMounted, onUpdated, ref, useId } from 'vue'
import { computeTooltipPosition, isFocusable, type TooltipPlacement } from './position'

const props = withDefaults(defineProps<{
  /** Plain-text content. Ignored when the `content` slot is provided. */
  text?:       string
  /** Preferred side; flips to the opposite side when there is no room. */
  placement?:  TooltipPlacement
  /** Disables the tooltip entirely (the trigger is rendered alone). */
  disabled?:   boolean
  /** Hover delay before opening, in ms. Keyboard focus and touch open at once. */
  openDelay?:  number
  /** Grace period after the pointer leaves, in ms. */
  closeDelay?: number
}>(), {
  text:       '',
  placement:  'top',
  disabled:   false,
  openDelay:  300,
  closeDelay: 100,
})

defineSlots<{
  /** The trigger. Wrapped in a focusable span when it cannot take focus itself. */
  default?: () => unknown
  /** Rich, NON-interactive content (a few lines, emphasis). */
  content?: () => unknown
}>()

const GAP = 8

const tooltipId = `wp-tooltip-${useId()}`

const root = ref<HTMLElement | null>(null)
const bubble = ref<HTMLElement | null>(null)
const mounted = ref(false)
const teleportTarget = ref<HTMLElement | string>('body')
/** True when the slot's first element cannot take focus: the wrapper span does. */
const wrapperFocusable = ref(false)
/** The element carrying `aria-describedby` (the trigger or the wrapper span). */
let describedEl: HTMLElement | null = null

const open = ref(false)
const actualPlacement = ref<TooltipPlacement>(props.placement)
const coords = ref({ top: 0, left: 0, arrow: 0 })

let openTimer: ReturnType<typeof setTimeout> | undefined
let closeTimer: ReturnType<typeof setTimeout> | undefined
let rafId = 0
let hoveringTrigger = false
let hoveringBubble = false
let keyboardFocus = false

const bubbleStyle = computed(() => ({
  top:  `${coords.value.top}px`,
  left: `${coords.value.left}px`,
  '--wp-tooltip-arrow': `${coords.value.arrow}px`,
}))

function clearTimers() {
  clearTimeout(openTimer)
  clearTimeout(closeTimer)
  openTimer = undefined
  closeTimer = undefined
}

// --- Trigger detection -------------------------------------------------------

function firstElement(): HTMLElement | null {
  const el = root.value?.firstElementChild
  return el instanceof HTMLElement ? el : null
}

function syncDescribedBy() {
  if (!root.value) return
  const child = firstElement()
  const target = isFocusable(child) ? child! : root.value
  wrapperFocusable.value = target === root.value
  if (describedEl && describedEl !== target) removeDescribedBy(describedEl)
  describedEl = target
  if (props.disabled) { removeDescribedBy(target); return }
  const ids = (target.getAttribute('aria-describedby') ?? '').split(/\s+/).filter(Boolean)
  if (!ids.includes(tooltipId)) target.setAttribute('aria-describedby', [...ids, tooltipId].join(' '))
}

function removeDescribedBy(el: HTMLElement) {
  const ids = (el.getAttribute('aria-describedby') ?? '').split(/\s+/).filter(id => id && id !== tooltipId)
  if (ids.length) el.setAttribute('aria-describedby', ids.join(' '))
  else el.removeAttribute('aria-describedby')
}

// --- Open / close ------------------------------------------------------------

function show() {
  if (props.disabled) return
  clearTimers()
  if (open.value) return
  open.value = true
  addGlobalListeners()
  void nextTick(updatePosition)
}

function hide() {
  clearTimers()
  if (!open.value) return
  open.value = false
  removeGlobalListeners()
}

function scheduleShow() {
  clearTimeout(closeTimer)
  closeTimer = undefined
  if (open.value || openTimer) return
  openTimer = setTimeout(show, props.openDelay)
}

function scheduleHide() {
  clearTimeout(openTimer)
  openTimer = undefined
  if (closeTimer) return
  closeTimer = setTimeout(() => {
    closeTimer = undefined
    if (!hoveringTrigger && !hoveringBubble && !keyboardFocus) hide()
  }, props.closeDelay)
}

// --- Positioning ---------------------------------------------------------------

function updatePosition() {
  const anchor = describedEl ?? root.value
  if (!open.value || !anchor || !bubble.value) return
  const r = anchor.getBoundingClientRect()
  const vw = document.documentElement.clientWidth || window.innerWidth
  const vh = document.documentElement.clientHeight || window.innerHeight
  // Trigger scrolled out of view: a bubble pointing at nothing is noise.
  if (r.bottom < 0 || r.top > vh || r.right < 0 || r.left > vw) { hide(); return }
  const pos = computeTooltipPosition(
    { top: r.top, left: r.left, width: r.width, height: r.height },
    { width: bubble.value.offsetWidth, height: bubble.value.offsetHeight },
    { width: vw, height: vh },
    props.placement,
    GAP,
  )
  actualPlacement.value = pos.placement
  coords.value = { top: pos.top, left: pos.left, arrow: pos.arrowOffset }
}

function requestPosition() {
  if (rafId) return
  rafId = requestAnimationFrame(() => { rafId = 0; updatePosition() })
}

// --- Event handlers ------------------------------------------------------------

function onTriggerEnter(e: PointerEvent) {
  if (e.pointerType === 'touch') return
  hoveringTrigger = true
  scheduleShow()
}
function onTriggerLeave(e: PointerEvent) {
  if (e.pointerType === 'touch') return
  hoveringTrigger = false
  scheduleHide()
}
function onBubbleEnter(e: PointerEvent) {
  if (e.pointerType === 'touch') return
  hoveringBubble = true
  clearTimeout(closeTimer)
  closeTimer = undefined
}
function onBubbleLeave(e: PointerEvent) {
  if (e.pointerType === 'touch') return
  hoveringBubble = false
  scheduleHide()
}

let touchStarted = false
function onPointerDown(e: PointerEvent) {
  touchStarted = e.pointerType === 'touch'
}
function onPointerUp(e: PointerEvent) {
  if (e.pointerType !== 'touch' || !touchStarted) return
  touchStarted = false
  if (open.value) hide()
  else show()
}

function isKeyboardFocus(el: Element): boolean {
  // A mouse click or a tap also focuses a button; only keyboard focus (focus-visible)
  // should open, hover and touch have their own paths.
  try { return el.matches(':focus-visible') } catch { return true }
}

function onFocusIn(e: FocusEvent) {
  const target = e.target
  if (!(target instanceof Element) || !isKeyboardFocus(target)) return
  keyboardFocus = true
  show()
}
function onFocusOut(e: FocusEvent) {
  const next = e.relatedTarget
  if (next instanceof Node && root.value?.contains(next)) return
  keyboardFocus = false
  hide()
}

function onKeydown(e: KeyboardEvent) {
  // Neither preventDefault nor stopPropagation: a modal around us still closes
  // on Escape, and focus stays where it is.
  if (e.key === 'Escape' || e.key === 'Esc') {
    keyboardFocus = false
    hoveringTrigger = false
    hoveringBubble = false
    hide()
  }
}

function onDocumentPointerDown(e: PointerEvent) {
  const target = e.target
  if (!(target instanceof Node)) return
  if (root.value?.contains(target) || bubble.value?.contains(target)) return
  hoveringTrigger = false
  hoveringBubble = false
  keyboardFocus = false
  hide()
}

function addGlobalListeners() {
  document.addEventListener('keydown', onKeydown)
  document.addEventListener('pointerdown', onDocumentPointerDown, true)
  window.addEventListener('scroll', requestPosition, { capture: true, passive: true })
  window.addEventListener('resize', requestPosition, { passive: true })
}
function removeGlobalListeners() {
  document.removeEventListener('keydown', onKeydown)
  document.removeEventListener('pointerdown', onDocumentPointerDown, true)
  window.removeEventListener('scroll', requestPosition, { capture: true })
  window.removeEventListener('resize', requestPosition)
  if (rafId) cancelAnimationFrame(rafId)
  rafId = 0
}

onMounted(() => {
  const dialog = root.value?.closest('dialog')
  if (dialog) teleportTarget.value = dialog
  mounted.value = true
  syncDescribedBy()
})
onUpdated(() => {
  syncDescribedBy()
  if (props.disabled) hide()
})
onBeforeUnmount(() => {
  hide()
  if (describedEl) removeDescribedBy(describedEl)
})
</script>

<template>
  <span
    ref="root"
    class="wp-tooltip-trigger"
    :tabindex="wrapperFocusable && !disabled ? 0 : undefined"
    @pointerenter="onTriggerEnter"
    @pointerleave="onTriggerLeave"
    @pointerdown="onPointerDown"
    @pointerup="onPointerUp"
    @focusin="onFocusIn"
    @focusout="onFocusOut"
  >
    <slot />
    <Teleport v-if="mounted" :to="teleportTarget">
      <Transition name="wp-tooltip-fade">
        <div
          v-show="open"
          :id="tooltipId"
          ref="bubble"
          role="tooltip"
          :class="['wp-tooltip', `wp-tooltip--${actualPlacement}`]"
          :style="bubbleStyle"
          @pointerenter="onBubbleEnter"
          @pointerleave="onBubbleLeave"
        >
          <slot name="content">{{ text }}</slot>
          <span class="wp-tooltip__arrow" aria-hidden="true"></span>
        </div>
      </Transition>
    </Teleport>
  </span>
</template>

<style scoped>
.wp-tooltip-trigger {
  display: inline-flex;
  max-width: 100%;
}
.wp-tooltip-trigger[tabindex]:focus-visible {
  outline: var(--wp-focus-ring, 2px solid #00AAEF);
  outline-offset: var(--wp-focus-offset, 2px);
  border-radius: var(--wp-radius-sm, 4px);
}

/* Above WpShareSheet / locale menus (200), the install banner (9998) and the
   cookie consent (9999). Native modal dialogs live in the top layer instead:
   the bubble is teleported inside them (see script). */
.wp-tooltip {
  position: fixed;
  z-index: 10000;
  box-sizing: border-box;
  max-width: min(280px, calc(100vw - 16px));
  width: max-content;
  padding: 6px 10px;
  border-radius: var(--wp-radius-sm, 4px);
  background: var(--wp-color-navy, #1B2B56);
  color: var(--wp-color-white, #FFFFFF);
  box-shadow: var(--wp-shadow-md, 0 4px 24px rgba(27, 43, 86, 0.10));
  font-family: var(--wp-font-body, 'Barlow', sans-serif);
  font-size: var(--wp-text-sm, 0.875rem);
  font-weight: 400;
  line-height: 1.4;
  text-align: left;
  white-space: normal;
  overflow-wrap: anywhere;
  pointer-events: auto;
}

/* Dark theme: invert the bubble so it stands out from the navy surface. */
[data-theme="dark"] .wp-tooltip {
  background: var(--wp-color-white, #FFFFFF);
  color: var(--wp-color-navy, #1B2B56);
  box-shadow: 0 4px 24px rgba(0, 0, 0, 0.4);
}

.wp-tooltip__arrow {
  position: absolute;
  width: 8px;
  height: 8px;
  background: inherit;
  transform: rotate(45deg);
}
.wp-tooltip--top .wp-tooltip__arrow    { bottom: -4px; left: calc(var(--wp-tooltip-arrow, 50%) - 4px); }
.wp-tooltip--bottom .wp-tooltip__arrow { top: -4px;    left: calc(var(--wp-tooltip-arrow, 50%) - 4px); }
.wp-tooltip--left .wp-tooltip__arrow   { right: -4px;  top: calc(var(--wp-tooltip-arrow, 50%) - 4px); }
.wp-tooltip--right .wp-tooltip__arrow  { left: -4px;   top: calc(var(--wp-tooltip-arrow, 50%) - 4px); }

.wp-tooltip-fade-enter-active,
.wp-tooltip-fade-leave-active {
  transition: opacity 0.12s ease;
}
.wp-tooltip-fade-enter-from,
.wp-tooltip-fade-leave-to {
  opacity: 0;
}
@media (prefers-reduced-motion: reduce) {
  .wp-tooltip-fade-enter-active,
  .wp-tooltip-fade-leave-active {
    transition: none;
  }
}
</style>
