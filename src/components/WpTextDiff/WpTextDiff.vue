<script setup lang="ts">
/**
 * Word-by-word comparison of two versions of a prose text ("rich diff" for
 * prose, as GitHub shows it), paragraph by paragraph.
 *
 * - Split layout: two labelled regions, old and new side by side, changed
 *   paragraphs in front of each other. Removed words in <del> on the left,
 *   added words in <ins> on the right.
 * - Unified layout: one column, removed words struck through then added words
 *   underlined, in reading order.
 * - `layout: 'auto'` picks split when the component itself (not the window) is
 *   at least 720px wide, so it also works inside a modal or a side panel.
 * - Colour is never the only signal (WCAG 1.4.1): strike / underline, and a
 *   visually hidden "removed: " / "added: " before each change.
 * - Runs of unchanged paragraphs are folded into a button that expands them.
 */
import { computed, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import { computeTextDiff, type TextDiffParagraph, type TextDiffPart } from './diff'

export type { TextDiffParagraph, TextDiffPart, TextDiffResult, TextDiffPartKind } from './diff'

const props = withDefaults(defineProps<{
  before?:            string
  after?:             string
  beforeLabel?:       string
  afterLabel?:        string
  layout?:            'auto' | 'split' | 'unified'
  /** Fold runs of unchanged paragraphs into a row that expands on click. */
  collapseUnchanged?: boolean
  /** Visually hidden prefix of an addition, for screen readers. */
  addedText?:         string
  /** Visually hidden prefix of a removal, for screen readers. */
  removedText?:       string
  identicalText?:     string
  /** Label of a folded row; `{n}` is replaced by the number of paragraphs. */
  unchangedText?:     string
}>(), {
  before:            '',
  after:             '',
  beforeLabel:       'Avant',
  afterLabel:        'Après',
  layout:            'auto',
  collapseUnchanged: true,
  addedText:         'ajouté',
  removedText:       'supprimé',
  identicalText:     'Les deux versions sont identiques.',
  unchangedText:     'Paragraphes identiques : {n}',
})

/** Width from which `layout: 'auto'` shows two columns. */
const SPLIT_MIN_WIDTH = 720

const uid = useId()
const beforeId = `wp-text-diff-${uid}-before`
const afterId = `wp-text-diff-${uid}-after`

const root = ref<HTMLElement | null>(null)
const width = ref(0)
let observer: ResizeObserver | null = null

onMounted(() => {
  if (!root.value) return
  width.value = root.value.getBoundingClientRect().width
  if (typeof ResizeObserver === 'undefined') return
  observer = new ResizeObserver((entries) => {
    const entry = entries[0]
    if (entry) width.value = entry.contentRect.width
  })
  observer.observe(root.value)
})
onBeforeUnmount(() => observer?.disconnect())

const split = computed(() => props.layout === 'split' || (props.layout === 'auto' && width.value >= SPLIT_MIN_WIDTH))

const result = computed(() => computeTextDiff(props.before, props.after))

type Row =
  | { kind: 'paragraph', key: string, paragraph: TextDiffParagraph }
  | { kind: 'fold', key: string, count: number, open: boolean }

/** Keys of the folds the reader opened; reset when the texts change. */
const opened = ref(new Set<string>())
watch(() => [props.before, props.after], () => { opened.value = new Set() })

function toggle(key: string) {
  const next = new Set(opened.value)
  if (next.has(key)) next.delete(key)
  else next.add(key)
  opened.value = next
}

const rows = computed<Row[]>(() => {
  const out: Row[] = []
  const paragraphs = result.value.paragraphs
  let i = 0
  while (i < paragraphs.length) {
    const p = paragraphs[i]!
    if (p.status === 'changed' || !props.collapseUnchanged) {
      out.push({ kind: 'paragraph', key: `p${i}`, paragraph: p })
      i++
      continue
    }
    const start = i
    while (i < paragraphs.length && paragraphs[i]!.status === 'unchanged') i++
    const key = `f${start}`
    const open = opened.value.has(key)
    out.push({ kind: 'fold', key, count: i - start, open })
    if (open) for (let k = start; k < i; k++) out.push({ kind: 'paragraph', key: `p${k}`, paragraph: paragraphs[k]! })
  }
  return out
})

const foldLabel = (count: number) => props.unchangedText.replace('{n}', String(count))

/** Parts shown on one side of the split layout. */
function sideParts(paragraph: TextDiffParagraph, side: 'before' | 'after'): TextDiffPart[] {
  if (paragraph.status === 'unchanged') return [{ kind: 'same', text: paragraph[side] }]
  const hidden = side === 'before' ? 'added' : 'removed'
  return paragraph.parts.filter(p => p.kind !== hidden)
}

function unifiedParts(paragraph: TextDiffParagraph): TextDiffPart[] {
  return paragraph.status === 'unchanged' ? [{ kind: 'same', text: paragraph.after }] : paragraph.parts
}

/** Grid line of a row in the split layout: line 1 holds the column headings. */
const gridRow = (index: number) => ({ gridRow: String(index + 2) })
const columnSpan = computed(() => ({ gridRow: `1 / span ${rows.value.length + 1}` }))
</script>

<template>
  <div
    ref="root"
    class="wp-text-diff"
    :class="split ? 'wp-text-diff--split' : 'wp-text-diff--unified'"
  >
    <p v-if="result.identical" class="wp-text-diff__identical">{{ identicalText }}</p>

    <div v-if="split" class="wp-text-diff__grid">
      <section
        v-for="side in (['before', 'after'] as const)"
        :key="side"
        class="wp-text-diff__column"
        :class="`wp-text-diff__column--${side}`"
        :style="columnSpan"
        :aria-labelledby="side === 'before' ? beforeId : afterId"
      >
        <div :id="side === 'before' ? beforeId : afterId" class="wp-text-diff__heading">
          {{ side === 'before' ? beforeLabel : afterLabel }}
        </div>
        <template v-for="(row, index) in rows" :key="row.key">
          <!-- The fold button lives in the old column and stretches over both. -->
          <div v-if="row.kind === 'fold'" class="wp-text-diff__fold-cell" :style="gridRow(index)">
            <button
              v-if="side === 'before'"
              type="button"
              class="wp-text-diff__fold"
              :aria-expanded="row.open"
              @click="toggle(row.key)"
            >
              <span class="wp-text-diff__chevron" aria-hidden="true" />
              {{ foldLabel(row.count) }}
            </button>
          </div>
          <div
            v-else
            class="wp-text-diff__cell"
            :class="{
              'wp-text-diff__cell--changed': row.paragraph.status === 'changed' && row.paragraph[side] !== null,
              'wp-text-diff__cell--empty': row.paragraph[side] === null,
            }"
            :style="gridRow(index)"
          >
            <p v-if="row.paragraph[side] !== null" class="wp-text-diff__paragraph">
              <template v-for="(part, k) in sideParts(row.paragraph, side)" :key="k">
                <del v-if="part.kind === 'removed'" class="wp-text-diff__del"><span class="wp-text-diff__sr">{{ removedText }}&nbsp;: </span>{{ part.text }}</del>
                <ins v-else-if="part.kind === 'added'" class="wp-text-diff__ins"><span class="wp-text-diff__sr">{{ addedText }}&nbsp;: </span>{{ part.text }}</ins>
                <template v-else>{{ part.text }}</template>
              </template>
            </p>
          </div>
        </template>
      </section>
    </div>

    <div v-else class="wp-text-diff__list">
      <template v-for="row in rows" :key="row.key">
        <button
          v-if="row.kind === 'fold'"
          type="button"
          class="wp-text-diff__fold"
          :aria-expanded="row.open"
          @click="toggle(row.key)"
        >
          <span class="wp-text-diff__chevron" aria-hidden="true" />
          {{ foldLabel(row.count) }}
        </button>
        <p
          v-else
          class="wp-text-diff__paragraph wp-text-diff__cell"
          :class="{ 'wp-text-diff__cell--changed': row.paragraph.status === 'changed' }"
        >
          <template v-for="(part, k) in unifiedParts(row.paragraph)" :key="k">
            <del v-if="part.kind === 'removed'" class="wp-text-diff__del"><span class="wp-text-diff__sr">{{ removedText }}&nbsp;: </span>{{ part.text }}</del>
            <ins v-else-if="part.kind === 'added'" class="wp-text-diff__ins"><span class="wp-text-diff__sr">{{ addedText }}&nbsp;: </span>{{ part.text }}</ins>
            <template v-else>{{ part.text }}</template>
          </template>
        </p>
      </template>
    </div>
  </div>
</template>

<style scoped>
.wp-text-diff {
  --wp-text-diff-gap: var(--wp-space-md, 16px);
  --wp-text-diff-del-bg: color-mix(in srgb, var(--wp-color-error, #dc2626) 16%, transparent);
  --wp-text-diff-ins-bg: color-mix(in srgb, var(--wp-color-success, #15803d) 16%, transparent);

  font-family: var(--wp-font-body, 'Barlow', sans-serif);
  font-size:   var(--wp-text-md, 1rem);
  line-height: 1.6;
  color:       var(--wp-color-text, var(--wp-color-navy, #1B2B56));
  min-width:   0;
}

.wp-text-diff__identical {
  margin: 0 0 var(--wp-space-sm, 8px);
  color:  var(--wp-color-text-sub, var(--wp-color-muted-strong, #636B82));
  font-size: var(--wp-text-sm, 0.875rem);
}

/* --- Split: one grid, two sub-grids sharing its rows so paragraphs align. --- */
.wp-text-diff__grid {
  display:               grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  column-gap:            var(--wp-text-diff-gap, 16px);
}
.wp-text-diff__column {
  display:            grid;
  grid-template-rows: subgrid;
  row-gap:            var(--wp-space-sm, 8px);
  min-width:          0;
}
.wp-text-diff__column--before { grid-column: 1; }
.wp-text-diff__column--after  { grid-column: 2; }

.wp-text-diff__heading {
  grid-row:       1;
  margin:         0;
  padding-bottom: var(--wp-space-xs, 4px);
  border-bottom:  1px solid var(--wp-color-border, #D5D9E4);
  font-family:    var(--wp-font-condensed, 'Barlow Condensed', sans-serif);
  font-size:      var(--wp-text-sm, 0.875rem);
  font-weight:    500;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color:          var(--wp-color-text-sub, var(--wp-color-muted-strong, #636B82));
}

.wp-text-diff__cell {
  min-width:     0;
  padding:       var(--wp-space-xs, 4px) var(--wp-space-sm, 8px);
  border-left:   3px solid transparent;
  border-radius: var(--wp-radius-sm, 4px);
}
.wp-text-diff__column--before .wp-text-diff__cell--changed { border-left-color: var(--wp-color-error, #dc2626); }
.wp-text-diff__column--after  .wp-text-diff__cell--changed { border-left-color: var(--wp-color-success, #15803d); }
.wp-text-diff__cell--empty {
  background: repeating-linear-gradient(
    135deg,
    transparent 0 6px,
    color-mix(in srgb, var(--wp-color-border, #D5D9E4) 45%, transparent) 6px 7px
  );
}
.wp-text-diff--unified .wp-text-diff__cell--changed { border-left-color: var(--wp-color-sky, #00AAEF); }

.wp-text-diff__paragraph {
  margin:        0;
  white-space:   pre-wrap;
  overflow-wrap: anywhere;
}

.wp-text-diff__list {
  display:        flex;
  flex-direction: column;
  gap:            var(--wp-space-sm, 8px);
}

/* --- Changes: colour AND a visible line, never colour alone (WCAG 1.4.1). --- */
.wp-text-diff__del,
.wp-text-diff__ins {
  color:                 inherit;
  border-radius:         2px;
  text-decoration-thickness: 2px;
  -webkit-box-decoration-break: clone;
  box-decoration-break:  clone;
}
.wp-text-diff__del {
  background:            var(--wp-text-diff-del-bg, rgba(220, 38, 38, 0.16));
  text-decoration-line:  line-through;
  text-decoration-color: var(--wp-color-error, #dc2626);
}
/* Unified layout: "vérifiecontrôle" reads as one word without a gap. */
.wp-text-diff__del + .wp-text-diff__ins { margin-inline-start: 0.25em; }
.wp-text-diff__ins {
  background:             var(--wp-text-diff-ins-bg, rgba(21, 128, 61, 0.16));
  text-decoration-line:    underline;
  text-decoration-color:   var(--wp-color-success, #15803d);
  text-underline-offset:   3px;
  /* A continuous line: broken at every descender, a whole added paragraph looks dotted. */
  text-decoration-skip-ink: none;
}

.wp-text-diff__sr {
  position: absolute;
  width: 1px; height: 1px;
  padding: 0; margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

/* --- Folded unchanged paragraphs. --- */
.wp-text-diff__fold-cell { min-width: 0; }
.wp-text-diff__fold {
  display:       flex;
  align-items:   center;
  gap:           var(--wp-space-sm, 8px);
  width:         100%;
  padding:       var(--wp-space-xs, 4px) var(--wp-space-sm, 8px);
  border:        1px dashed var(--wp-color-border, #D5D9E4);
  border-radius: var(--wp-radius-sm, 4px);
  background:    transparent;
  color:         var(--wp-color-text-sub, var(--wp-color-muted-strong, #636B82));
  font:          inherit;
  font-size:     var(--wp-text-sm, 0.875rem);
  text-align:    left;
  cursor:        pointer;
  transition:    background var(--wp-transition-fast, 0.1s ease);
}
.wp-text-diff__fold:hover { background: var(--wp-color-hover, color-mix(in srgb, var(--wp-color-border, #D5D9E4) 35%, transparent)); }
/* In the split layout the button sits in the old column and spans both. */
.wp-text-diff__fold-cell .wp-text-diff__fold {
  position: relative;
  z-index:  1;
  width:    calc(200% + var(--wp-text-diff-gap, 16px));
}
.wp-text-diff__chevron {
  width:        0;
  height:       0;
  border-top:   5px solid transparent;
  border-bottom: 5px solid transparent;
  border-left:  6px solid currentColor;
  transition:   transform var(--wp-transition-fast, 0.1s ease);
}
.wp-text-diff__fold[aria-expanded="true"] .wp-text-diff__chevron { transform: rotate(90deg); }
</style>
