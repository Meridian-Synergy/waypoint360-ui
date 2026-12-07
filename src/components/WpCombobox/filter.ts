/**
 * Pure filtering for WpCombobox. Kept out of the component so it can be tested
 * without a browser.
 */

export interface WpComboboxOption {
  value:     string
  label:     string
  disabled?: boolean
  /** Other names the option is known by (aliases, abbreviations). Searched, shown when they are what matched. */
  keywords?: string[]
  /** Secondary text shown under the label (serial number, e-mail…). Searched too. */
  hint?:     string
  /** Heading the option is listed under (e.g. "EASA countries"). Options of a group should be contiguous. */
  group?:    string
}

export interface WpComboboxMatch {
  option: WpComboboxOption
  /** The keyword that matched when the label did not: shown so the user sees why the option is listed. */
  via?:   string
}

/** Lower case, accents removed, every run of punctuation or spaces turned into one space. */
export function normalizeSearch(text: string): string {
  return text
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
}

/**
 * Every word of the query must appear in the text, in any order. A word is also
 * looked up in the text with its spaces removed, so "m400" finds "M 400" and
 * "matrice400" finds "Matrice 400".
 */
function containsAll(text: string, words: string[]): boolean {
  const spaced = normalizeSearch(text)
  const compact = spaced.replace(/ /g, '')
  return words.every(w => spaced.includes(w) || compact.includes(w))
}

// Lower is better: label starting with the query, then a word of the label
// starting with it, then any label match, then hint, then keyword.
function rank(option: WpComboboxOption, query: string, words: string[]): { score: number, via?: string } | null {
  const label = normalizeSearch(option.label)
  if (containsAll(option.label, words)) {
    if (label.startsWith(query)) return { score: 0 }
    if (label.split(' ').some(part => part.startsWith(words[0]!))) return { score: 1 }
    return { score: 2 }
  }
  if (option.hint && containsAll(option.hint, words)) return { score: 3 }
  const keyword = option.keywords?.find(k => containsAll(k, words))
  if (keyword) return { score: 4, via: keyword }
  return null
}

/**
 * Options matching the query, best first; ties keep the caller's order. An empty
 * query returns every option, in the caller's order.
 */
export function filterOptions(options: readonly WpComboboxOption[], query: string): WpComboboxMatch[] {
  const q = normalizeSearch(query)
  if (!q) return options.map(option => ({ option }))
  const words = q.split(' ')
  // With groups, the ranking happens inside each group, groups keeping the caller's order:
  // a group is never split in two by a better match further down.
  const groupOrder = new Map<string, number>()
  for (const o of options) if (!groupOrder.has(o.group ?? '')) groupOrder.set(o.group ?? '', groupOrder.size)
  const groupOf = (o: WpComboboxOption) => groupOrder.get(o.group ?? '')!
  return options
    .map((option, index) => ({ option, index, r: rank(option, q, words) }))
    .filter((m): m is { option: WpComboboxOption, index: number, r: { score: number, via?: string } } => m.r !== null)
    .sort((a, b) => groupOf(a.option) - groupOf(b.option) || a.r.score - b.r.score || a.index - b.index)
    .map(({ option, r }) => (r.via ? { option, via: r.via } : { option }))
}
