/**
 * Tooltip placement, computed by hand (no dependency, no CSS anchor positioning:
 * anchor positioning is not guaranteed in every webview that consumes the DS,
 * WebKitGTK under Linux in particular).
 *
 * Pure function: viewport coordinates in, viewport coordinates out. The caller
 * reads `getBoundingClientRect()` and applies the result to a `position: fixed`
 * element.
 */

export type TooltipPlacement = 'top' | 'bottom' | 'left' | 'right'

export interface TooltipRect {
  top:    number
  left:   number
  width:  number
  height: number
}

export interface TooltipSize {
  width:  number
  height: number
}

export interface TooltipViewport {
  width:  number
  height: number
}

export interface TooltipPosition {
  /** Top edge of the bubble, viewport coordinates. */
  top:         number
  /** Left edge of the bubble, viewport coordinates. */
  left:        number
  /** Side actually used, after flipping. */
  placement:   TooltipPlacement
  /**
   * Arrow position along the bubble edge facing the trigger: from the bubble's
   * left edge (top/bottom) or top edge (left/right) to the arrow's centre.
   */
  arrowOffset: number
}

const OPPOSITE: Record<TooltipPlacement, TooltipPlacement> = {
  top:    'bottom',
  bottom: 'top',
  left:   'right',
  right:  'left',
}

function clamp(value: number, min: number, max: number): number {
  // When the bubble is larger than the room available, `max < min`: pin it to the
  // start edge so its beginning (where text starts) stays readable.
  if (max < min) return min
  return Math.min(Math.max(value, min), max)
}

/** Room left between the trigger and the viewport edge on each side, margin removed. */
function roomOn(side: TooltipPlacement, t: TooltipRect, v: TooltipViewport, margin: number): number {
  switch (side) {
    case 'top':    return t.top - margin
    case 'bottom': return v.height - (t.top + t.height) - margin
    case 'left':   return t.left - margin
    case 'right':  return v.width - (t.left + t.width) - margin
  }
}

function needed(side: TooltipPlacement, size: TooltipSize, gap: number): number {
  return (side === 'top' || side === 'bottom' ? size.height : size.width) + gap
}

/**
 * Pick the side, place the bubble, then shift it back inside the viewport.
 *
 * 1. The requested side if the bubble fits there; otherwise the opposite side if
 *    it fits; otherwise whichever of the two has more room.
 * 2. Centre the bubble on the trigger along the other axis.
 * 3. Clamp both axes into the viewport, keeping `margin` px from every edge.
 * 4. Point the arrow at the trigger's centre, kept at least `arrowPadding` px
 *    from the bubble's corners (so it never sticks out of a rounded corner).
 */
export function computeTooltipPosition(
  triggerRect: TooltipRect,
  tooltipSize: TooltipSize,
  viewport: TooltipViewport,
  placement: TooltipPlacement = 'top',
  gap = 8,
  margin = 8,
  arrowPadding = 12,
): TooltipPosition {
  const t = triggerRect
  const s = tooltipSize
  const opposite = OPPOSITE[placement]

  let side = placement
  if (roomOn(placement, t, viewport, margin) < needed(placement, s, gap)) {
    if (roomOn(opposite, t, viewport, margin) >= needed(opposite, s, gap)) side = opposite
    else if (roomOn(opposite, t, viewport, margin) > roomOn(placement, t, viewport, margin)) side = opposite
  }

  const centerX = t.left + t.width / 2
  const centerY = t.top + t.height / 2

  let top: number
  let left: number
  switch (side) {
    case 'top':
      top = t.top - gap - s.height
      left = centerX - s.width / 2
      break
    case 'bottom':
      top = t.top + t.height + gap
      left = centerX - s.width / 2
      break
    case 'left':
      top = centerY - s.height / 2
      left = t.left - gap - s.width
      break
    case 'right':
      top = centerY - s.height / 2
      left = t.left + t.width + gap
      break
  }

  top = clamp(top, margin, viewport.height - margin - s.height)
  left = clamp(left, margin, viewport.width - margin - s.width)

  const vertical = side === 'top' || side === 'bottom'
  const rawArrow = vertical ? centerX - left : centerY - top
  const length = vertical ? s.width : s.height
  const arrowOffset = clamp(rawArrow, arrowPadding, length - arrowPadding)

  return { top, left, placement: side, arrowOffset }
}

/**
 * Whether an element takes keyboard focus as it is: natively focusable (link with
 * href, enabled form control, button…) or given `tabindex >= 0`.
 *
 * Reads only `tabIndex` and `disabled`, so it can be tested without a DOM. The
 * browser already resolves `tabIndex` to 0 for natively focusable elements and to
 * -1 for the rest; a disabled control still reports 0 but cannot take focus.
 */
export function isFocusable(el: { tabIndex: number, hasAttribute(name: string): boolean } | null | undefined): boolean {
  if (!el) return false
  if (el.hasAttribute('disabled')) return false
  return el.tabIndex >= 0
}
