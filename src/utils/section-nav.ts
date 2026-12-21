export interface SectionTop { id: string; top: number }

/** Tolerance below the top edge: a section that has just reached it already counts as current. */
export const ACTIVE_SLACK_PX = 8

/**
 * Current section: the last one whose top has passed the visible top edge (sticky header included).
 * Before the first one, the first; at the very bottom, the last one even if too short to reach the edge,
 * otherwise its link would never light up.
 */
export function activeSectionId(sections: SectionTop[], offset: number, atBottom = false): string | null {
  if (!sections.length) return null
  if (atBottom) return sections[sections.length - 1]!.id
  let current = sections[0]!.id
  for (const s of sections) {
    if (s.top <= offset + ACTIVE_SLACK_PX) current = s.id
    else break
  }
  return current
}

/** An explicit choice (open or closed) wins; without one, open by default on a wide screen only. */
export function initialOpen(stored: string | null, wide: boolean, defaultOpen: boolean): boolean {
  if (stored === 'open') return true
  if (stored === 'closed') return false
  return defaultOpen && wide
}
