import { describe, it, expect } from 'vitest'
import { filterOptions, normalizeSearch, type WpComboboxOption } from '../src/components/WpCombobox/filter'

// Fictitious catalogue, shaped like the drone models of the app.
const MODELS: WpComboboxOption[] = [
  { value: 'agras', label: 'Agras T40' },
  { value: 'm4e', label: 'Matrice 4E', keywords: ['M4E', 'Matrice 4 Enterprise'] },
  { value: 'm4t', label: 'Matrice 4T' },
  { value: 'm400', label: 'Matrice 400', keywords: ['M400', 'Matrice 400 RTK'] },
  { value: 'm350', label: 'Matrice 350 RTK' },
  { value: 'mini5', label: 'Mini 5 Pro', keywords: ['Mini Pro 5'] },
  { value: 'p4rtk', label: 'Phantom 4 RTK', keywords: ['P4 RTK', 'P4RTK'] },
  { value: 'eye', label: 'Hélice Évolution', hint: 'SN-ÉTÉ-0001' },
]
const values = (q: string) => filterOptions(MODELS, q).map(m => m.option.value)

describe('normalizeSearch', () => {
  it('drops accents, case and punctuation', () => {
    expect(normalizeSearch('  Hélice-Évolution  (v2) ')).toBe('helice evolution v2')
  })
})

describe('filterOptions', () => {
  it('returns every option in the given order for an empty or blank query', () => {
    expect(values('')).toEqual(MODELS.map(m => m.value))
    expect(values('  ')).toEqual(MODELS.map(m => m.value))
  })

  it('matches every word, in any order and partially', () => {
    expect(values('mat 4')).toEqual(['m4e', 'm4t', 'm400'])
    expect(values('4 mat')).toEqual(['m4e', 'm4t', 'm400'])
    expect(values('rtk')).toEqual(['m350', 'p4rtk', 'm400'])
  })

  it('ignores accents and case on both sides', () => {
    expect(values('HELICE')).toEqual(['eye'])
    expect(values('évol')).toEqual(['eye'])
  })

  it('finds a word typed without its space', () => {
    expect(values('matrice400')).toEqual(['m400'])
    expect(values('p4rtk')).toContain('p4rtk')
  })

  it('finds an option by keyword and says which keyword matched', () => {
    expect(filterOptions(MODELS, 'm400')).toEqual([{ option: MODELS[3], via: 'M400' }])
    expect(filterOptions(MODELS, 'mini pro 5')).toEqual([{ option: MODELS[5] }])
    expect(filterOptions(MODELS, 'enterprise')).toEqual([{ option: MODELS[1], via: 'Matrice 4 Enterprise' }])
  })

  it('a label match is never shown as a keyword match', () => {
    expect(filterOptions(MODELS, 'matrice 4e')[0]).toEqual({ option: MODELS[1] })
  })

  it('searches the hint', () => {
    expect(values('sn ete')).toEqual(['eye'])
  })

  it('ranks a label starting with the query first, then a word starting with it, then the rest', () => {
    const opts: WpComboboxOption[] = [
      { value: 'a', label: 'Super Air' },
      { value: 'b', label: 'Hair 2' },
      { value: 'c', label: 'Air 3' },
      { value: 'd', label: 'Lito', keywords: ['air'] },
    ]
    expect(filterOptions(opts, 'air').map(m => m.option.value)).toEqual(['c', 'a', 'b', 'd'])
  })

  it('returns nothing when no word matches', () => {
    expect(values('wingtra')).toEqual([])
  })
})

describe('filterOptions with groups', () => {
  const COUNTRIES: WpComboboxOption[] = [
    { value: 'FR', label: 'France', group: 'EASA' },
    { value: 'DE', label: 'Allemagne', group: 'EASA' },
    { value: 'CA', label: 'Canada', group: 'Amérique du Nord' },
    { value: 'US', label: 'États-Unis', group: 'Amérique du Nord' },
    { value: 'AN', label: 'Andorre', group: 'Autres' },
  ]
  it('keeps the groups in the given order, ranking inside each group', () => {
    // "an" starts "Andorre" (best score) but Andorre's group comes last, and France matches inside a word only.
    expect(filterOptions(COUNTRIES, 'an').map(m => m.option.value)).toEqual(['FR', 'CA', 'AN'])
  })
  it('never splits a group', () => {
    const groups = filterOptions(COUNTRIES, 'a').map(m => m.option.group)
    const seen: string[] = []
    for (const g of groups) if (seen.at(-1) !== g) { expect(seen).not.toContain(g); seen.push(g!) }
  })
})
