import { describe, it, expect } from 'vitest'
import { computeTooltipPosition, isFocusable, type TooltipRect } from '../src/components/WpTooltip/position'

/**
 * WpTooltip placement. Pure function, so every case is a plain number check:
 * viewport 1000x800, bubble 200x40, gap 8, margin 8, arrow padding 12.
 */
const VP = { width: 1000, height: 800 }
const SIZE = { width: 200, height: 40 }
const GAP = 8

/** A 100x20 trigger centred at (cx, cy). */
function trigger(cx: number, cy: number, w = 100, h = 20): TooltipRect {
  return { left: cx - w / 2, top: cy - h / 2, width: w, height: h }
}

describe('computeTooltipPosition: each placement when there is room', () => {
  const t = trigger(500, 400) // left 450, top 390, right 550, bottom 410

  it('top: above the trigger, centred', () => {
    expect(computeTooltipPosition(t, SIZE, VP, 'top', GAP))
      .toEqual({ top: 390 - 8 - 40, left: 400, placement: 'top', arrowOffset: 100 })
  })
  it('bottom: below the trigger, centred', () => {
    expect(computeTooltipPosition(t, SIZE, VP, 'bottom', GAP))
      .toEqual({ top: 418, left: 400, placement: 'bottom', arrowOffset: 100 })
  })
  it('left: left of the trigger, vertically centred', () => {
    expect(computeTooltipPosition(t, SIZE, VP, 'left', GAP))
      .toEqual({ top: 380, left: 450 - 8 - 200, placement: 'left', arrowOffset: 20 })
  })
  it('right: right of the trigger, vertically centred', () => {
    expect(computeTooltipPosition(t, SIZE, VP, 'right', GAP))
      .toEqual({ top: 380, left: 558, placement: 'right', arrowOffset: 20 })
  })
  it('defaults: top, gap 8', () => {
    expect(computeTooltipPosition(t, SIZE, VP)).toEqual(computeTooltipPosition(t, SIZE, VP, 'top', 8))
  })
})

describe('computeTooltipPosition: flips to the opposite side', () => {
  it('top → bottom near the top edge', () => {
    const r = computeTooltipPosition(trigger(500, 30), SIZE, VP, 'top', GAP)
    expect(r.placement).toBe('bottom')
    expect(r.top).toBe(40 + 8)
  })
  it('bottom → top near the bottom edge', () => {
    const r = computeTooltipPosition(trigger(500, 780), SIZE, VP, 'bottom', GAP)
    expect(r.placement).toBe('top')
    expect(r.top).toBe(770 - 8 - 40)
  })
  it('left → right near the left edge', () => {
    const r = computeTooltipPosition(trigger(60, 400), SIZE, VP, 'left', GAP)
    expect(r.placement).toBe('right')
    expect(r.left).toBe(110 + 8)
  })
  it('right → left near the right edge', () => {
    const r = computeTooltipPosition(trigger(940, 400), SIZE, VP, 'right', GAP)
    expect(r.placement).toBe('left')
    expect(r.left).toBe(890 - 8 - 200)
  })
  it('exact fit does not flip (boundary)', () => {
    // room on top = top - margin = 56 - 8 = 48 = height + gap
    const r = computeTooltipPosition({ left: 450, top: 56, width: 100, height: 20 }, SIZE, VP, 'top', GAP)
    expect(r.placement).toBe('top')
    expect(r.top).toBe(8)
  })
  it('fits nowhere: keeps the requested side when it has more room', () => {
    const tall = { width: 200, height: 500 }
    const r = computeTooltipPosition(trigger(500, 450), tall, VP, 'top', GAP)
    expect(r.placement).toBe('top')
  })
  it('fits nowhere: takes the opposite side when it has more room', () => {
    const tall = { width: 200, height: 500 }
    const r = computeTooltipPosition(trigger(500, 300), tall, VP, 'top', GAP)
    expect(r.placement).toBe('bottom')
    // Clamped back inside the viewport, bottom margin kept.
    expect(r.top).toBe(800 - 8 - 500)
  })
})

describe('computeTooltipPosition: clamps inside the viewport with an 8 px margin', () => {
  it('left edge', () => {
    const r = computeTooltipPosition(trigger(30, 400, 20), SIZE, VP, 'top', GAP)
    expect(r.left).toBe(8)
  })
  it('right edge', () => {
    const r = computeTooltipPosition(trigger(985, 400, 20), SIZE, VP, 'bottom', GAP)
    expect(r.left).toBe(1000 - 8 - 200)
  })
  it('top edge (side placement)', () => {
    const r = computeTooltipPosition(trigger(500, 10), SIZE, VP, 'right', GAP)
    expect(r.placement).toBe('right')
    expect(r.top).toBe(8)
  })
  it('bottom edge (side placement)', () => {
    const r = computeTooltipPosition(trigger(500, 795), SIZE, VP, 'left', GAP)
    expect(r.placement).toBe('left')
    expect(r.top).toBe(800 - 8 - 40)
  })
  it('bubble wider than the viewport: pinned to the start margin', () => {
    const r = computeTooltipPosition(trigger(150, 400), { width: 400, height: 40 }, { width: 300, height: 800 }, 'top', GAP)
    expect(r.left).toBe(8)
  })
  it('custom margin is honoured', () => {
    const r = computeTooltipPosition(trigger(30, 400, 20), SIZE, VP, 'top', GAP, 16)
    expect(r.left).toBe(16)
  })
})

describe('computeTooltipPosition: the arrow keeps pointing at the trigger', () => {
  it('shifted bubble (left edge): arrow on the trigger centre', () => {
    const r = computeTooltipPosition(trigger(40, 400, 20), SIZE, VP, 'top', GAP)
    expect(r.left + r.arrowOffset).toBe(40)
  })
  it('shifted bubble (right edge): arrow on the trigger centre', () => {
    const r = computeTooltipPosition(trigger(960, 400, 20), SIZE, VP, 'bottom', GAP)
    expect(r.left + r.arrowOffset).toBe(960)
  })
  it('shifted bubble (top edge, side placement): arrow on the trigger centre', () => {
    const r = computeTooltipPosition(trigger(500, 20, 100, 10), SIZE, VP, 'right', GAP)
    expect(r.top + r.arrowOffset).toBe(20)
  })
  it('shifted bubble (bottom edge, side placement): arrow on the trigger centre', () => {
    const r = computeTooltipPosition(trigger(500, 780, 100, 10), SIZE, VP, 'left', GAP)
    expect(r.top + r.arrowOffset).toBe(780)
  })
  it('trigger centre beyond the bubble corner: arrow stops at the padding', () => {
    const r = computeTooltipPosition(trigger(3, 400, 6), SIZE, VP, 'top', GAP)
    expect(r.left).toBe(8)
    expect(r.arrowOffset).toBe(12)
  })
  it('same at the far corner', () => {
    const r = computeTooltipPosition(trigger(997, 400, 6), SIZE, VP, 'top', GAP)
    expect(r.arrowOffset).toBe(200 - 12)
  })
  it('custom arrow padding', () => {
    const r = computeTooltipPosition(trigger(3, 400, 6), SIZE, VP, 'top', GAP, 8, 20)
    expect(r.arrowOffset).toBe(20)
  })
})

describe('isFocusable', () => {
  const el = (tabIndex: number, attrs: string[] = []) => ({
    tabIndex,
    hasAttribute: (n: string) => attrs.includes(n),
  })
  it('natively focusable (tabIndex 0)', () => expect(isFocusable(el(0))).toBe(true))
  it('positive tabindex', () => expect(isFocusable(el(2))).toBe(true))
  it('not focusable (tabIndex -1, e.g. a badge span)', () => expect(isFocusable(el(-1))).toBe(false))
  it('disabled control', () => expect(isFocusable(el(0, ['disabled']))).toBe(false))
  it('missing element', () => {
    expect(isFocusable(null)).toBe(false)
    expect(isFocusable(undefined)).toBe(false)
  })
})
