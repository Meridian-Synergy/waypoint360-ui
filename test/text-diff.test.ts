import { describe, it, expect } from 'vitest'
import { computeTextDiff, countWords, splitParagraphs, type TextDiffPart } from '../src/components/WpTextDiff/diff'

// Fictitious SORA-like prose, never a real operator's text.
const LONG = 'Le télépilote vérifie avant chaque vol que la zone d’évolution est dégagée, ' +
  'que la zone tampon de 50 mètres est balisée et que les tiers ont été informés. ' +
  'En cas de vent supérieur à 10 m/s, le vol est reporté sans délai.'

const sideOf = (parts: TextDiffPart[], side: 'before' | 'after') =>
  parts.filter(p => p.kind === 'same' || p.kind === (side === 'before' ? 'removed' : 'added')).map(p => p.text).join('')

describe('splitParagraphs', () => {
  it('splits on blank lines, ignores surrounding blanks and CRLF', () => {
    expect(splitParagraphs('\n Un.\r\n\r\nDeux\nsuite.\n  \n\nTrois. ')).toEqual(['Un.', 'Deux\nsuite.', 'Trois.'])
    expect(splitParagraphs('   ')).toEqual([])
  })
})

describe('countWords', () => {
  it('counts accented words, elisions and hyphenated words as one', () => {
    expect(countWords('L’été, aujourd’hui : c’est-à-dire 50 m/s !')).toBe(6)
  })
})

describe('computeTextDiff', () => {
  it('marks identical texts as identical, whatever the blank lines around', () => {
    const r = computeTextDiff('Un.\n\nDeux.', '\nUn.\n\n\nDeux.\n')
    expect(r.identical).toBe(true)
    expect(r.addedWords + r.removedWords).toBe(0)
    expect(r.paragraphs.map(p => p.status)).toEqual(['unchanged', 'unchanged'])
  })

  it('isolates a single word changed in a long paragraph', () => {
    const r = computeTextDiff(LONG, LONG.replace('vérifie', 'contrôle'))
    expect(r.identical).toBe(false)
    expect(r.paragraphs).toHaveLength(1)
    const p = r.paragraphs[0]!
    expect(p.status).toBe('changed')
    if (p.status !== 'changed') return
    expect(p.parts.filter(x => x.kind !== 'same')).toEqual([
      { kind: 'removed', text: 'vérifie' },
      { kind: 'added', text: 'contrôle' },
    ])
    expect([r.removedWords, r.addedWords]).toEqual([1, 1])
    // Each side rebuilds its own text exactly.
    expect(sideOf(p.parts, 'before')).toBe(LONG)
    expect(sideOf(p.parts, 'after')).toBe(LONG.replace('vérifie', 'contrôle'))
  })

  it('tells accents apart (été ≠ ete) and keeps punctuation as its own change', () => {
    const r = computeTextDiff('Vol prévu l’été, à l’aube.', 'Vol prévu l’ete, à l’aube !')
    const p = r.paragraphs[0]!
    if (p.status !== 'changed') throw new Error('expected a changed paragraph')
    const changes = p.parts.filter(x => x.kind !== 'same').map(x => `${x.kind}:${x.text}`)
    expect(changes).toEqual(['removed:été', 'added:ete', 'removed:.', 'added: !'])
    expect([r.removedWords, r.addedWords]).toEqual([1, 1])
  })

  it('groups a rewritten phrase into one removal then one addition', () => {
    const p = computeTextDiff('un deux trois quatre', 'un DEUX TROIS quatre').paragraphs[0]!
    if (p.status !== 'changed') throw new Error('expected a changed paragraph')
    expect(p.parts).toEqual([
      { kind: 'same', text: 'un ' },
      { kind: 'removed', text: 'deux trois' },
      { kind: 'added', text: 'DEUX TROIS' },
      { kind: 'same', text: ' quatre' },
    ])
  })

  it('shows an added paragraph alone, the others unchanged', () => {
    const r = computeTextDiff('Un.\n\nTrois.', 'Un.\n\nDeux nouveaux mots.\n\nTrois.')
    expect(r.paragraphs).toEqual([
      { status: 'unchanged', before: 'Un.', after: 'Un.' },
      { status: 'changed', before: null, after: 'Deux nouveaux mots.', parts: [{ kind: 'added', text: 'Deux nouveaux mots.' }] },
      { status: 'unchanged', before: 'Trois.', after: 'Trois.' },
    ])
    expect([r.removedWords, r.addedWords]).toEqual([0, 3])
  })

  it('shows a removed paragraph alone', () => {
    const r = computeTextDiff('Un.\n\nDeux mots.\n\nTrois.', 'Un.\n\nTrois.')
    expect(r.paragraphs[1]).toEqual({ status: 'changed', before: 'Deux mots.', after: null, parts: [{ kind: 'removed', text: 'Deux mots.' }] })
    expect([r.removedWords, r.addedWords]).toEqual([2, 0])
  })

  it('aligns a reworded paragraph in front of its old version, even after an inserted one', () => {
    const before = `Intro.\n\n${LONG}\n\nFin.`
    const after = `Intro.\n\nParagraphe tout neuf sur la météo.\n\n${LONG.replace('50', '30')}\n\nFin.`
    const r = computeTextDiff(before, after)
    expect(r.paragraphs.map(p => [p.status, p.before === null ? '∅' : 'B', p.after === null ? '∅' : 'A'].join(''))).toEqual([
      'unchangedBA', 'changed∅A', 'changedBA', 'unchangedBA',
    ])
    expect([r.removedWords, r.addedWords]).toEqual([1, 6 + 1])
  })

  it('treats an empty before as a first version: everything added', () => {
    const r = computeTextDiff('', 'Premier.\n\nSecond paragraphe.')
    expect(r.identical).toBe(false)
    expect(r.paragraphs.every(p => p.status === 'changed' && p.before === null)).toBe(true)
    expect([r.removedWords, r.addedWords]).toEqual([0, 3])
  })

  it('treats an empty after as everything removed', () => {
    const r = computeTextDiff('Premier.\n\nSecond paragraphe.', '')
    expect(r.paragraphs.every(p => p.status === 'changed' && p.after === null)).toBe(true)
    expect([r.removedWords, r.addedWords]).toEqual([3, 0])
  })

  it('two empty texts are identical and have no paragraph', () => {
    expect(computeTextDiff('', '')).toEqual({ paragraphs: [], addedWords: 0, removedWords: 0, identical: true })
  })

  it('handles a 10 000 character text quickly', () => {
    const big = Array.from({ length: 25 }, (_, i) => `${i}. ${LONG}`).join('\n\n').slice(0, 10_000)
    const changed = big.replace(/vérifie/g, 'contrôle')
    const t = performance.now()
    const r = computeTextDiff(big, changed)
    expect(performance.now() - t).toBeLessThan(1000)
    expect(r.addedWords).toBe(r.removedWords)
    expect(r.addedWords).toBeGreaterThan(20)
  })
})
