import type { Meta, StoryObj } from '@storybook/vue3'
import { onBeforeUnmount, onMounted } from 'vue'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import WpTooltip from './WpTooltip.vue'
import WpBadge from '../WpBadge/WpBadge.vue'
import WpButton from '../WpButton/WpButton.vue'
import WpModal from '../WpModal/WpModal.vue'

const meta: Meta<typeof WpTooltip> = {
  title: 'Components/WpTooltip',
  component: WpTooltip,
  tags: ['autodocs'],
  argTypes: {
    placement: { control: 'select', options: ['top', 'bottom', 'left', 'right'] },
  },
  args: {
    text: 'Dernière utilisation : 4 décembre 2026',
    placement: 'top',
    disabled: false,
    openDelay: 300,
    closeDelay: 100,
  },
  parameters: {
    // Fail the story test on any axe violation, not just report it.
    a11y: { test: 'error' },
    docs: {
      description: {
        component:
          'Accessible tooltip (WAI-ARIA APG, WCAG 1.4.13): opens on hover (300 ms), keyboard focus ' +
          '(immediately) and touch tap; closes on leave (100 ms grace, the bubble is hoverable), blur, ' +
          'Escape and a press elsewhere. Non-interactive content only. A non-focusable trigger ' +
          '(badge, icon) is wrapped in a focusable span.',
      },
    },
  },
}
export default meta

type Story = StoryObj<typeof WpTooltip>

const PAD = 'padding: 72px 160px; display: flex; gap: 24px; align-items: center; flex-wrap: wrap'

/** The bubble described by an element (teleported to body, so looked up in the document). */
function bubbleOf(el: Element): HTMLElement {
  const id = el.getAttribute('aria-describedby')
  const bubble = id ? document.getElementById(id) : null
  if (!bubble) throw new Error('No tooltip referenced by aria-describedby')
  return bubble
}

function touch(el: Element, type: 'pointerdown' | 'pointerup') {
  el.dispatchEvent(new PointerEvent(type, { pointerType: 'touch', bubbles: true, isPrimary: true }))
}

/**
 * Keyboard: focus opens at once, Escape closes and leaves focus on the trigger.
 * `aria-describedby` sits on the real trigger (a button is focusable).
 */
export const Default: Story = {
  render: args => ({
    components: { WpTooltip, WpButton },
    setup: () => ({ args }),
    template: `
      <div style="${PAD}">
        <WpTooltip v-bind="args"><WpButton variant="secondary">Activité</WpButton></WpTooltip>
      </div>`,
  }),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    const button = c.getByRole('button', { name: 'Activité' })
    const bubble = bubbleOf(button)
    await expect(bubble).toHaveAttribute('role', 'tooltip')
    await expect(button).toHaveAccessibleDescription('Dernière utilisation : 4 décembre 2026')
    await expect(bubble).not.toBeVisible()

    await userEvent.tab()
    await expect(button).toHaveFocus()
    await waitFor(() => expect(bubble).toBeVisible())

    await userEvent.keyboard('{Escape}')
    await waitFor(() => expect(bubble).not.toBeVisible())
    await expect(button).toHaveFocus()

    await userEvent.tab()
    await waitFor(() => expect(button).not.toHaveFocus())
  },
}

/** Hover: opens after the delay, stays open while the pointer is on the bubble. */
export const Hover: Story = {
  render: Default.render,
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Activité' })
    const bubble = bubbleOf(button)
    await userEvent.hover(button)
    await waitFor(() => expect(bubble).toBeVisible())
    await userEvent.unhover(button)
    await userEvent.hover(bubble)
    await new Promise(r => setTimeout(r, 250))
    await expect(bubble).toBeVisible()
    await userEvent.unhover(bubble)
    await waitFor(() => expect(bubble).not.toBeVisible())
  },
}

export const Placements: Story = {
  render: args => ({
    components: { WpTooltip, WpButton },
    setup: () => ({ args }),
    template: `
      <div style="${PAD}">
        <WpTooltip v-bind="args" placement="top"    text="En haut"><WpButton variant="secondary">top</WpButton></WpTooltip>
        <WpTooltip v-bind="args" placement="bottom" text="En bas"><WpButton variant="secondary">bottom</WpButton></WpTooltip>
        <WpTooltip v-bind="args" placement="left"   text="À gauche"><WpButton variant="secondary">left</WpButton></WpTooltip>
        <WpTooltip v-bind="args" placement="right"  text="À droite"><WpButton variant="secondary">right</WpButton></WpTooltip>
      </div>`,
  }),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    for (const side of ['top', 'bottom', 'left', 'right'] as const) {
      const button = c.getByRole('button', { name: side })
      await userEvent.tab()
      await expect(button).toHaveFocus()
      const bubble = bubbleOf(button)
      await waitFor(() => expect(bubble).toBeVisible())
      await expect(bubble).toHaveClass(`wp-tooltip--${side}`)
      const b = bubble.getBoundingClientRect()
      const t = button.getBoundingClientRect()
      if (side === 'top') await expect(b.bottom).toBeLessThanOrEqual(t.top)
      if (side === 'bottom') await expect(b.top).toBeGreaterThanOrEqual(t.bottom)
      if (side === 'left') await expect(b.right).toBeLessThanOrEqual(t.left)
      if (side === 'right') await expect(b.left).toBeGreaterThanOrEqual(t.right)
    }
  },
}

/** Long text wraps within 280 px. */
export const LongText: Story = {
  args: {
    text:
      'Dernière utilisation le 4 décembre 2026 à 18 h 42, depuis l’application mobile. ' +
      'Outils utilisés cette semaine : carnet de vol, préparation de mission, carte des zones, ' +
      'météo aéronautique et planificateur.',
  },
  render: Default.render,
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Activité' })
    await userEvent.tab()
    const bubble = bubbleOf(button)
    await waitFor(() => expect(bubble).toBeVisible())
    await expect(bubble.getBoundingClientRect().width).toBeLessThanOrEqual(280)
    await expect(bubble.getBoundingClientRect().height).toBeGreaterThan(40)
  },
}

/** Rich, non-interactive content through the `content` slot. */
export const RichContent: Story = {
  render: args => ({
    components: { WpTooltip, WpButton },
    setup: () => ({ args }),
    template: `
      <div style="${PAD}">
        <WpTooltip v-bind="args">
          <WpButton variant="secondary">Cette semaine</WpButton>
          <template #content>
            <strong>Actif 5 jours sur 7</strong><br>
            Dernier jour : jeudi 4 décembre<br>
            Outils : carnet de vol, carte
          </template>
        </WpTooltip>
      </div>`,
  }),
}

/**
 * A badge cannot take focus: the component wraps it in a span with `tabindex="0"`,
 * which carries `aria-describedby`.
 */
export const NonFocusableTrigger: Story = {
  render: args => ({
    components: { WpTooltip, WpBadge },
    setup: () => ({ args }),
    template: `
      <div style="${PAD}">
        <WpTooltip v-bind="args"><WpBadge label="Actif cette semaine" variant="active" /></WpTooltip>
      </div>`,
  }),
  play: async ({ canvasElement }) => {
    const badge = canvasElement.querySelector('.wp-badge')!
    const wrapper = badge.parentElement!
    await expect(wrapper).toHaveAttribute('tabindex', '0')
    await expect(wrapper).toHaveAttribute('aria-describedby')
    await expect(badge).not.toHaveAttribute('aria-describedby')
    await userEvent.tab()
    await expect(wrapper).toHaveFocus()
    await waitFor(() => expect(bubbleOf(wrapper)).toBeVisible())
  },
}

/** Touch: a tap opens, a tap elsewhere closes. */
export const Touch: Story = {
  render: NonFocusableTrigger.render,
  play: async ({ canvasElement }) => {
    const badge = canvasElement.querySelector('.wp-badge')!
    const bubble = bubbleOf(badge.parentElement!)
    touch(badge, 'pointerdown')
    touch(badge, 'pointerup')
    await waitFor(() => expect(bubble).toBeVisible())
    touch(document.body, 'pointerdown')
    await waitFor(() => expect(bubble).not.toBeVisible())
    // A second tap on the trigger toggles: open, then closed.
    touch(badge, 'pointerdown')
    touch(badge, 'pointerup')
    await waitFor(() => expect(bubble).toBeVisible())
    touch(badge, 'pointerdown')
    touch(badge, 'pointerup')
    await waitFor(() => expect(bubble).not.toBeVisible())
  },
}

/** Near the viewport edges: the bubble flips and shifts back inside, the arrow still points at the trigger. */
export const ScreenEdge: Story = {
  args: { text: 'Une infobulle près du bord de l’écran, recalée à l’intérieur.' },
  render: args => ({
    components: { WpTooltip, WpButton },
    setup: () => ({ args }),
    template: `
      <div style="display: flex; justify-content: space-between; align-items: flex-start; width: 100%">
        <WpTooltip v-bind="args"><WpButton variant="secondary">Gauche</WpButton></WpTooltip>
        <WpTooltip v-bind="args" placement="right"><WpButton variant="secondary">Droite</WpButton></WpTooltip>
      </div>`,
  }),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await userEvent.tab()
    const left = c.getByRole('button', { name: 'Gauche' })
    let bubble = bubbleOf(left)
    await waitFor(() => expect(bubble).toBeVisible())
    let b = bubble.getBoundingClientRect()
    await expect(b.left).toBeGreaterThanOrEqual(8)
    await expect(b.top).toBeGreaterThanOrEqual(8)

    await userEvent.tab()
    const right = c.getByRole('button', { name: 'Droite' })
    bubble = bubbleOf(right)
    await waitFor(() => expect(bubble).toBeVisible())
    b = bubble.getBoundingClientRect()
    await expect(bubble).toHaveClass('wp-tooltip--left')
    await expect(b.right).toBeLessThanOrEqual(document.documentElement.clientWidth - 8)
  },
}

/** `disabled`: no bubble, no description, the trigger is left untouched. */
export const Disabled: Story = {
  args: { disabled: true },
  render: Default.render,
  play: async ({ canvasElement }) => {
    const button = within(canvasElement).getByRole('button', { name: 'Activité' })
    await expect(button).not.toHaveAttribute('aria-describedby')
  },
}

/**
 * Inside a WpModal: the native `<dialog>` sits in the top layer, so the bubble is
 * teleported into the dialog rather than into `body`, where it would be hidden.
 */
export const InModal: Story = {
  render: args => ({
    components: { WpTooltip, WpModal, WpBadge },
    setup: () => ({ args }),
    template: `
      <WpModal title="Membre">
        <WpTooltip v-bind="args"><WpBadge label="Actif" variant="active" /></WpTooltip>
      </WpModal>`,
  }),
  play: async () => {
    const dialog = document.querySelector('dialog')!
    const wrapper = dialog.querySelector('.wp-badge')!.parentElement!
    const bubble = bubbleOf(wrapper)
    await expect(dialog.contains(bubble)).toBe(true)
  },
}

/**
 * Dark theme. The bubble is teleported out of the story, so the theme is set the
 * way the app sets it: `data-theme="dark"` on `<html>`.
 */
export const Dark: Story = {
  render: args => ({
    components: { WpTooltip, WpBadge },
    setup() {
      const root = document.documentElement
      const previous = root.getAttribute('data-theme')
      onMounted(() => root.setAttribute('data-theme', 'dark'))
      onBeforeUnmount(() => {
        if (previous === null) root.removeAttribute('data-theme')
        else root.setAttribute('data-theme', previous)
      })
      return { args }
    },
    template: `
      <div style="${PAD}; background: var(--wp-color-dark-bg, #10192C)">
        <WpTooltip v-bind="args"><WpBadge label="SORA" variant="navy" :dot="false" /></WpTooltip>
        <WpTooltip v-bind="args" placement="bottom" text="Actif depuis 12 jours"><WpBadge label="Actif" variant="active" /></WpTooltip>
      </div>`,
  }),
  parameters: { backgrounds: { default: 'dark' } },
  play: async ({ canvasElement }) => {
    await userEvent.tab()
    const wrapper = canvasElement.querySelector('.wp-badge')!.parentElement!
    const bubble = bubbleOf(wrapper)
    await waitFor(() => expect(bubble).toBeVisible())
    await expect(getComputedStyle(bubble).backgroundColor).toBe('rgb(255, 255, 255)')
  },
}
