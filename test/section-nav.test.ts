import { describe, it, expect } from 'vitest'
import { activeSectionId, initialOpen, ACTIVE_SLACK_PX } from '../src/utils/section-nav'

const S = [{ id: 'a', top: 300 }, { id: 'b', top: 900 }, { id: 'c', top: 1600 }]

describe('activeSectionId', () => {
  it('avant la première section, la première est courante', () => {
    expect(activeSectionId(S, 96)).toBe('a')
  })
  it('la dernière section passée sous l’en-tête collant est courante', () => {
    expect(activeSectionId([{ id: 'a', top: -500 }, { id: 'b', top: 90 }, { id: 'c', top: 700 }], 96)).toBe('b')
  })
  it('une section juste arrivée au bord compte déjà', () => {
    expect(activeSectionId([{ id: 'a', top: -10 }, { id: 'b', top: 96 + ACTIVE_SLACK_PX }], 96)).toBe('b')
  })
  it('tout en bas de la page, la dernière section s’allume même si elle est courte', () => {
    expect(activeSectionId([{ id: 'a', top: -800 }, { id: 'b', top: 200 }, { id: 'c', top: 600 }], 96, true)).toBe('c')
  })
  it('sans section, rien', () => {
    expect(activeSectionId([], 96)).toBeNull()
  })
})

describe('initialOpen', () => {
  it('ouvert par défaut sur un écran large, fermé sur un écran moyen', () => {
    expect(initialOpen(null, true, true)).toBe(true)
    expect(initialOpen(null, false, true)).toBe(false)
  })
  it('le choix de la personne prime, dans les deux sens', () => {
    expect(initialOpen('closed', true, true)).toBe(false)
    expect(initialOpen('open', false, true)).toBe(true)
  })
  it('une valeur inconnue revient au défaut', () => {
    expect(initialOpen('xyz', true, true)).toBe(true)
  })
})
