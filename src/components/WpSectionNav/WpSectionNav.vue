<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import { activeSectionId, initialOpen } from '../../utils/section-nav'

/**
 * Outline of a long page: its sections, the current one highlighted while scrolling, a click that lands below the
 * sticky header. Collapsible; the open/closed choice is kept in the browser. On a narrow screen a floating button
 * opens the list from the bottom, on the left to leave the right corner to the assistant button.
 *
 * Sections are page elements found by `id`: those not rendered (permissions, inactive step) are skipped, so the
 * outline always matches what the person sees.
 */
export interface WpSectionNavItem {
  id: string
  label: string
  /** Status dot: `done` complete, `missing` something left to do. */
  state?: 'done' | 'missing'
}

const props = withDefaults(defineProps<{
  items: WpSectionNavItem[]
  title?: string
  openLabel?: string
  closeLabel?: string
  mobileLabel?: string
  /** Close button of the mobile sheet. */
  sheetCloseLabel?: string
  /** Height of what stays stuck at the top of the page (header, step bar), in pixels. */
  offset?: number
  storageKey?: string
  defaultOpen?: boolean
}>(), {
  title: 'On this page',
  openLabel: 'Show the outline',
  closeLabel: 'Hide the outline',
  mobileLabel: 'Outline',
  sheetCloseLabel: 'Close',
  offset: 96,
  storageKey: 'wp-section-nav',
  defaultOpen: true,
})

const emit = defineEmits<{ navigate: [id: string] }>()

const WIDE = '(min-width: 1280px)'
const NARROW = '(max-width: 899px)'
const open = ref(true)
const narrow = ref(false)
const sheet = ref(false)
const active = ref<string | null>(null)

// The ids rendered right now: a computed over `document.getElementById` would never refresh (the DOM is not reactive),
// and at first mount the page's sections are not in the document yet.
const present = ref<string[]>([])
const visible = computed(() => props.items.filter(i => present.value.includes(i.id)))
function refreshPresent() {
  const ids = props.items.map(i => i.id).filter(id => document.getElementById(id))
  if (ids.join('|') !== present.value.join('|')) present.value = ids
}

// The page may scroll inside a container (an app shell with `overflow: auto`) rather than the window.
function scrollerOf(el: Element | null): HTMLElement | null {
  for (let p = el?.parentElement; p && p !== document.body; p = p.parentElement) {
    const o = getComputedStyle(p).overflowY
    if ((o === 'auto' || o === 'scroll') && p.scrollHeight > p.clientHeight) return p
  }
  return null
}
// Where `position: sticky; top: 0` sticks: below the container's border AND padding, like `offset` itself.
function stickyEdge(box: HTMLElement): number {
  return box.getBoundingClientRect().top + box.clientTop + (parseFloat(getComputedStyle(box).paddingTop) || 0)
}
function scroller(): HTMLElement | null {
  const first = props.items.map(i => document.getElementById(i.id)).find(Boolean) ?? null
  return scrollerOf(first)
}

function store(v: boolean) {
  try { localStorage.setItem(props.storageKey, v ? 'open' : 'closed') } catch { /* storage unavailable: the choice lasts for this visit */ }
}
function toggle() { open.value = !open.value; store(open.value) }

let frame = 0
function measure() {
  frame = 0
  refreshPresent()
  const box = scroller()
  const base = box ? stickyEdge(box) : 0
  const tops = visible.value
    .map(i => ({ id: i.id, top: (document.getElementById(i.id)?.getBoundingClientRect().top ?? Infinity) - base }))
    .filter(s => Number.isFinite(s.top))
  const atBottom = box
    ? box.scrollTop + box.clientHeight >= box.scrollHeight - 2
    : window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2
  active.value = activeSectionId(tops, props.offset, atBottom)
}
function onScroll() { if (!frame) frame = requestAnimationFrame(measure) }

function go(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  const box = scrollerOf(el)
  if (box) box.scrollTo({ top: el.getBoundingClientRect().top - stickyEdge(box) + box.scrollTop - props.offset, behavior: 'smooth' })
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - props.offset, behavior: 'smooth' })
  history.replaceState(history.state, '', `#${id}`)
  active.value = id
  sheet.value = false
  emit('navigate', id)
}

let mq: MediaQueryList | null = null
let observer: MutationObserver | null = null
function onMq() { narrow.value = !!mq?.matches }

onMounted(() => {
  let stored: string | null = null
  try { stored = localStorage.getItem(props.storageKey) } catch { stored = null }
  open.value = initialOpen(stored, window.matchMedia(WIDE).matches, props.defaultOpen)
  mq = window.matchMedia(NARROW); onMq(); mq.addEventListener('change', onMq)
  // Capture: a scroll inside a container does not bubble up to the window.
  document.addEventListener('scroll', onScroll, { passive: true, capture: true })
  observer = new MutationObserver(onScroll)
  observer.observe(document.body, { childList: true, subtree: true })
  window.addEventListener('resize', onScroll, { passive: true })
  measure()
})
onBeforeUnmount(() => {
  document.removeEventListener('scroll', onScroll, { capture: true })
  observer?.disconnect()
  window.removeEventListener('resize', onScroll)
  mq?.removeEventListener('change', onMq)
  if (frame) cancelAnimationFrame(frame)
})
// A section appearing or disappearing (step change) changes the current one.
watch(() => props.items.map(i => i.id).join('|'), () => requestAnimationFrame(measure))
</script>

<template>
  <template v-if="visible.length">
    <aside v-if="!narrow" class="wp-snav" :class="{ 'wp-snav--closed': !open }" :style="{ top: `${offset}px` }" data-testid="section-nav">
      <button type="button" class="wp-snav__toggle" :aria-expanded="open" :aria-label="open ? closeLabel : openLabel" :title="open ? closeLabel : openLabel" data-testid="section-nav-toggle" @click="toggle">
        <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 5h12M4 10h12M4 15h8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" /></svg>
        <span v-if="open" class="wp-snav__title">{{ title }}</span>
      </button>
      <nav v-if="open" :aria-label="title">
        <ul class="wp-snav__list">
          <li v-for="i in visible" :key="i.id">
            <a :href="`#${i.id}`" class="wp-snav__link" :class="{ 'wp-snav__link--active': active === i.id }" :aria-current="active === i.id ? 'location' : undefined" :data-testid="`section-nav-${i.id}`" @click.prevent="go(i.id)">
              <span v-if="i.state" class="wp-snav__dot" :class="`wp-snav__dot--${i.state}`" aria-hidden="true" />
              <span>{{ i.label }}</span>
            </a>
          </li>
        </ul>
      </nav>
    </aside>
    <template v-else>
      <button v-if="!sheet" type="button" class="wp-snav-fab" :aria-expanded="sheet" data-testid="section-nav-mobile" @click="sheet = true">
        <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 5h12M4 10h12M4 15h8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" /></svg>
        {{ mobileLabel }}
      </button>
      <div v-if="sheet" class="wp-snav-sheet" role="dialog" :aria-label="title" data-testid="section-nav-sheet">
        <div class="wp-snav-sheet__head">
          <p class="wp-snav__title">{{ title }}</p>
          <button type="button" class="wp-snav-sheet__close" data-testid="section-nav-sheet-close" @click="sheet = false">{{ sheetCloseLabel }}</button>
        </div>
        <ul class="wp-snav__list">
          <li v-for="i in visible" :key="i.id">
            <a :href="`#${i.id}`" class="wp-snav__link" :class="{ 'wp-snav__link--active': active === i.id }" @click.prevent="go(i.id)">
              <span v-if="i.state" class="wp-snav__dot" :class="`wp-snav__dot--${i.state}`" aria-hidden="true" />
              <span>{{ i.label }}</span>
            </a>
          </li>
        </ul>
      </div>
    </template>
  </template>
</template>

<style scoped>
.wp-snav {
  align-self: flex-start;
  background: var(--wp-color-surface, #fff);
  border: 1px solid var(--wp-color-border, #d5d9e4);
  border-radius: var(--wp-radius, 10px);
  flex: 0 0 240px;
  max-height: calc(100vh - 120px);
  overflow-y: auto;
  padding: 10px;
  position: sticky;
  width: 240px;
}
.wp-snav--closed { flex-basis: 44px; padding: 6px; width: 44px; }
.wp-snav__toggle {
  align-items: center; background: none; border: 0; border-radius: 8px; color: var(--wp-color-text-sub, #636b82);
  cursor: pointer; display: flex; gap: 8px; min-height: 32px; padding: 4px 6px; text-align: left; width: 100%;
}
.wp-snav__toggle:hover { background: var(--wp-color-hover, #eceef3); }
.wp-snav__title { color: var(--wp-color-text-sub, #636b82); font-size: .75rem; font-weight: 700; letter-spacing: .04em; margin: 0; text-transform: uppercase; }
.wp-snav__list { list-style: none; margin: 6px 0 0; padding: 0; }
.wp-snav__link {
  align-items: center; border-left: 2px solid transparent; border-radius: 0 6px 6px 0; color: var(--wp-color-text, #0b1f3a);
  display: flex; font-size: .875rem; gap: 8px; line-height: 1.3; padding: 7px 8px; text-decoration: none;
}
.wp-snav__link:hover { background: var(--wp-color-hover, #eceef3); }
.wp-snav__link--active { background: var(--wp-color-active, #e6f6fd); border-left-color: var(--wp-color-sky, #00aaef); color: var(--wp-color-active-text, #0074a8); font-weight: 600; }
.wp-snav__dot { border-radius: 50%; flex: 0 0 8px; height: 8px; width: 8px; }
.wp-snav__dot--done { background: #22a06b; }
.wp-snav__dot--missing { background: var(--wp-color-orange, #e8590c); }
.wp-snav-fab {
  align-items: center; background: var(--wp-color-surface, #fff); border: 1px solid var(--wp-color-border, #d5d9e4); border-radius: 999px;
  bottom: 16px; box-shadow: var(--wp-shadow, 0 4px 14px rgba(0,0,0,.15)); color: var(--wp-color-text, #0b1f3a); display: flex;
  font-size: .875rem; font-weight: 600; gap: 6px; left: 16px; min-height: 44px; padding: 0 16px; position: fixed; z-index: 1051;
}
/* Above map libraries (Leaflet controls reach 1000), below an app drawer and its backdrop (1100+).
   Right padding keeps the list clear of a floating assistant button in the bottom-right corner. */
.wp-snav-sheet {
  background: var(--wp-color-surface, #fff); border-top: 1px solid var(--wp-color-border, #d5d9e4); border-radius: 14px 14px 0 0;
  bottom: 0; box-shadow: 0 -8px 24px rgba(0,0,0,.18); left: 0; max-height: 60vh; overflow-y: auto; padding: 12px 84px 20px 16px;
  position: fixed; right: 0; z-index: 1050;
}
.wp-snav-sheet__head { align-items: center; display: flex; justify-content: space-between; margin-right: -68px; }
.wp-snav-sheet__close {
  background: none; border: 1px solid var(--wp-color-border, #d5d9e4); border-radius: 999px; color: var(--wp-color-text, #0b1f3a);
  cursor: pointer; font-size: .875rem; font-weight: 600; min-height: 36px; padding: 0 14px;
}
</style>
