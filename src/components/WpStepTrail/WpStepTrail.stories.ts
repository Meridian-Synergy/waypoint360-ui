import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'
import { expect, userEvent, within } from 'storybook/test'
import WpStepTrail from './WpStepTrail.vue'

const meta: Meta<typeof WpStepTrail> = {
  title: 'Components/WpStepTrail',
  component: WpStepTrail,
  tags: ['autodocs'],
}
export default meta

type Story = StoryObj<typeof WpStepTrail>

const CASE_STEPS = [
  { key: 'draft', label: 'Préparation', state: 'done' as const },
  { key: 'signed', label: 'Constat signé' },
  { key: 'final', label: 'Mesure définitive' },
  { key: 'validated', label: 'Validé' },
]

/** Progress indicator: nothing is clickable, the current step is announced with `aria-current="step"`. */
export const Progress: Story = {
  render: () => ({
    components: { WpStepTrail },
    setup: () => ({ steps: CASE_STEPS, current: ref('signed') }),
    template: '<WpStepTrail v-model="current" :steps="steps" label="Avancement du dossier" />',
  }),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    await expect(c.queryAllByRole('tab')).toHaveLength(0)
    await expect(c.queryAllByRole('button')).toHaveLength(0)
    const current = canvasElement.querySelectorAll('[aria-current="step"]')
    await expect(current).toHaveLength(1)
    await expect(current[0]).toHaveTextContent('Constat signé')
    // A done step shows a tick, the others keep their number.
    await expect(canvasElement.querySelector('.trail__step--done .trail__dot')).toHaveTextContent('✓')
    await expect(current[0]!.querySelector('.trail__dot')).toHaveTextContent('2')
  },
}

/** Tablist: any step opens, arrows move between steps, states need not be monotone. */
export const Interactive: Story = {
  render: () => ({
    components: { WpStepTrail },
    setup: () => ({
      steps: [
        { key: 'prep', label: 'Préparation', note: '2/3', state: 'partial' as const },
        { key: 'flight', label: 'Vol', state: 'todo' as const },
        { key: 'report', label: 'Restitution', state: 'done' as const },
      ],
      current: ref('prep'),
    }),
    template: '<WpStepTrail v-model="current" :steps="steps" label="Étapes de l’intervention" interactive id-prefix="etape" tour-prefix="intervention-etape" />',
  }),
  play: async ({ canvasElement }) => {
    const c = within(canvasElement)
    const tabs = within(c.getByRole('tablist', { name: 'Étapes de l’intervention' })).getAllByRole('tab')
    await expect(tabs).toHaveLength(3)
    await expect(tabs[0]).toHaveAttribute('id', 'etape-tab-prep')
    await expect(tabs[0]).toHaveAttribute('aria-controls', 'etape-panel-prep')
    await expect(tabs[0]).toHaveAttribute('data-tour', 'intervention-etape-prep')
    await userEvent.click(tabs[2]!)
    await expect(tabs[2]).toHaveAttribute('aria-selected', 'true')
    await userEvent.keyboard('{ArrowRight}')
    await expect(tabs[0]).toHaveAttribute('aria-selected', 'true')
    await expect(tabs[0]).toHaveFocus()
  },
}

/** A single tab offers no choice: the interactive trail hides itself. */
export const SingleTab: Story = {
  render: () => ({
    components: { WpStepTrail },
    setup: () => ({ steps: [{ key: 'only', label: 'Seule étape' }], current: ref('only') }),
    template: '<WpStepTrail v-model="current" :steps="steps" label="Étapes" interactive />',
  }),
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).queryByRole('tablist')).toBeNull()
  },
}
