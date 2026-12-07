/**
 * Pure model of WpTextDiff: compares two versions of a prose text word by word,
 * paragraph by paragraph. Kept out of the component so it can be tested without
 * a browser.
 */
// `diff` (jsdiff) is the design system's FIRST runtime dependency: an exception
// decided by the product owner (framing WAYPOINT360_HISTORIQUE_TEXTES_CADRAGE.md, § 9).
// A comparison algorithm is not something to rewrite. Consumers import the DS
// source, so their package manager installs it as a regular dependency.
import { diffWordsWithSpace } from 'diff'

export type TextDiffPartKind = 'same' | 'added' | 'removed'

export interface TextDiffPart {
  kind: TextDiffPartKind
  text: string
}

/**
 * One paragraph of the comparison. `before` is null when the paragraph only
 * exists in the new version, `after` is null when it was removed. A changed
 * paragraph lists its parts in reading order: the old side is made of the
 * `same` + `removed` parts, the new side of the `same` + `added` parts.
 */
export type TextDiffParagraph =
  | { status: 'unchanged', before: string, after: string }
  | { status: 'changed', before: string | null, after: string | null, parts: TextDiffPart[] }

export interface TextDiffResult {
  paragraphs:   TextDiffParagraph[]
  addedWords:   number
  removedWords: number
  identical:    boolean
}

/** Paragraphs are separated by blank lines; surrounding blanks are not content. */
export function splitParagraphs(text: string): string[] {
  return text
    .replace(/\r\n?/g, '\n')
    .split(/\n[ \t]*\n+/)
    .map(p => p.trim())
    .filter(p => p.length > 0)
}

const WORD = /[\p{L}\p{N}]+(?:['’-][\p{L}\p{N}]+)*/gu

/** Words of a text: "aujourd'hui" and "c'est-à-dire" count as one word each. */
export function countWords(text: string): number {
  return text.match(WORD)?.length ?? 0
}

/** Word-level diff of one paragraph, with readable runs of changes. */
export function diffParagraph(before: string, after: string): TextDiffPart[] {
  const raw: TextDiffPart[] = diffWordsWithSpace(before, after).map(c => ({
    kind: c.added ? 'added' : c.removed ? 'removed' : 'same',
    text: c.value,
  }))
  // A lone space kept between two changes splits a rewritten phrase into
  // "-a +A -b +B": fold it into the change so the reader gets "-a b +A B".
  for (let i = 1; i < raw.length - 1; i++) {
    const part = raw[i]!
    if (part.kind === 'same' && /^\s+$/.test(part.text) && raw[i - 1]!.kind !== 'same' && raw[i + 1]!.kind !== 'same') {
      raw.splice(i, 1, { kind: 'removed', text: part.text }, { kind: 'added', text: part.text })
      i++
    }
  }
  // Within each run of changes, all removed text first, then all added text.
  const parts: TextDiffPart[] = []
  let removed = ''
  let added = ''
  const flush = () => {
    if (removed) parts.push({ kind: 'removed', text: removed })
    if (added) parts.push({ kind: 'added', text: added })
    removed = ''
    added = ''
  }
  for (const part of raw) {
    if (part.kind === 'removed') removed += part.text
    else if (part.kind === 'added') added += part.text
    else {
      flush()
      const last = parts.at(-1)
      if (last?.kind === 'same') last.text += part.text
      else parts.push({ ...part })
    }
  }
  flush()
  return parts
}

const normalizedWords = (text: string) => (text.toLowerCase().match(WORD) ?? [])

/** Share of words two paragraphs have in common (0 to 1, Dice coefficient). */
function similarity(a: string, b: string): number {
  const wa = normalizedWords(a)
  const wb = normalizedWords(b)
  if (wa.length === 0 && wb.length === 0) return 1
  const counts = new Map<string, number>()
  for (const w of wa) counts.set(w, (counts.get(w) ?? 0) + 1)
  let common = 0
  for (const w of wb) {
    const n = counts.get(w) ?? 0
    if (n > 0) { common++; counts.set(w, n - 1) }
  }
  return (2 * common) / (wa.length + wb.length)
}

/** Below this share of common words, two paragraphs are "removed + added", not "changed". */
const PAIR_THRESHOLD = 0.4

type Step = { before?: string, after?: string }

/** Longest common subsequence of exact paragraphs; the gaps are returned between the anchors. */
function alignExact(a: string[], b: string[]): Step[] {
  const n = a.length
  const m = b.length
  const lcs: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0))
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--)
      lcs[i]![j] = a[i] === b[j] ? lcs[i + 1]![j + 1]! + 1 : Math.max(lcs[i + 1]![j]!, lcs[i]![j + 1]!)
  const steps: Step[] = []
  let i = 0
  let j = 0
  while (i < n || j < m) {
    if (i < n && j < m && a[i] === b[j]) { steps.push({ before: a[i], after: b[j] }); i++; j++ }
    else if (j < m && (i >= n || lcs[i]![j + 1]! >= lcs[i + 1]![j]!)) { steps.push({ after: b[j] }); j++ }
    else { steps.push({ before: a[i] }); i++ }
  }
  return steps
}

/**
 * Inside a gap between identical paragraphs, pairs the old and new paragraphs
 * that resemble each other (in order), so a reworded paragraph is shown as one
 * changed paragraph rather than a removal followed by an addition.
 */
function pairGap(removed: string[], added: string[]): Step[] {
  const n = removed.length
  const m = added.length
  const sim = removed.map(r => added.map(a => similarity(r, a)))
  const best: number[][] = Array.from({ length: n + 1 }, () => new Array<number>(m + 1).fill(0))
  for (let i = n - 1; i >= 0; i--)
    for (let j = m - 1; j >= 0; j--) {
      const s = sim[i]![j]!
      const pair = s >= PAIR_THRESHOLD ? best[i + 1]![j + 1]! + s : -1
      best[i]![j] = Math.max(pair, best[i + 1]![j]!, best[i]![j + 1]!)
    }
  const steps: Step[] = []
  let i = 0
  let j = 0
  while (i < n || j < m) {
    if (i < n && j < m && sim[i]![j]! >= PAIR_THRESHOLD && best[i]![j] === best[i + 1]![j + 1]! + sim[i]![j]!) {
      steps.push({ before: removed[i], after: added[j] }); i++; j++
    }
    else if (i < n && (j >= m || best[i]![j] === best[i + 1]![j])) { steps.push({ before: removed[i] }); i++ }
    else { steps.push({ after: added[j] }); j++ }
  }
  return steps
}

/** Compares two versions of a text: paragraphs aligned, words highlighted, words counted. */
export function computeTextDiff(before: string, after: string): TextDiffResult {
  const exact = alignExact(splitParagraphs(before ?? ''), splitParagraphs(after ?? ''))

  const steps: Step[] = []
  let gapRemoved: string[] = []
  let gapAdded: string[] = []
  const closeGap = () => {
    steps.push(...pairGap(gapRemoved, gapAdded))
    gapRemoved = []
    gapAdded = []
  }
  for (const step of exact) {
    if (step.before !== undefined && step.after !== undefined) { closeGap(); steps.push(step) }
    else if (step.before !== undefined) gapRemoved.push(step.before)
    else gapAdded.push(step.after!)
  }
  closeGap()

  let addedWords = 0
  let removedWords = 0
  const paragraphs: TextDiffParagraph[] = steps.map((step) => {
    const b = step.before ?? null
    const a = step.after ?? null
    if (b !== null && a !== null && b === a) return { status: 'unchanged', before: b, after: a }
    const parts: TextDiffPart[] = b !== null && a !== null
      ? diffParagraph(b, a)
      : b !== null ? [{ kind: 'removed', text: b }] : [{ kind: 'added', text: a! }]
    for (const p of parts) {
      if (p.kind === 'added') addedWords += countWords(p.text)
      else if (p.kind === 'removed') removedWords += countWords(p.text)
    }
    return { status: 'changed', before: b, after: a, parts }
  })

  return {
    paragraphs,
    addedWords,
    removedWords,
    identical: paragraphs.every(p => p.status === 'unchanged'),
  }
}
