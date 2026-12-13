import type { Meta, StoryObj } from '@storybook/vue3'
import { expect, within } from 'storybook/test'
import WpRadioGroup from './WpRadioGroup.vue'

const meta: Meta<typeof WpRadioGroup> = {
  title: 'Components/WpRadioGroup',
  component: WpRadioGroup,
  tags: ['autodocs'],
}
export default meta

type Story = StoryObj<typeof WpRadioGroup>

const options = [
  { value: 'EV', label: 'En vue du télépilote' },
  { value: 'HV', label: 'Hors vue du télépilote', disabled: true },
]

export const Default:  Story = { args: { label: "Pilotage de l'aéronef", modelValue: 'EV', options } }
export const WithError: Story = { args: { label: "Pilotage de l'aéronef", options, error: 'Champ requis.' } }

// A dark consumer must set --wp-scheme: accent-color paints only the checked state, the
// empty control is browser-drawn and would stay light on this surface.
export const Dark: Story = {
  args: { label: "Pilotage de l'aéronef", modelValue: 'EV', options },
  parameters: { backgrounds: { default: 'dark' } },
  decorators: [() => ({ template: '<div style="--wp-scheme: dark; --wp-color-text: #fff; --wp-color-text-sub: #f2f2f7; --wp-color-border: rgba(255,255,255,0.08);"><story /></div>' })],
}

// ⚠️ Le libellé doit nommer le champ : sans ce lien, un lecteur d'écran annonce un champ sans nom
// (WCAG 1.3.1 et 4.1.2). Le contrôle d'accessibilité de Storybook avertit sans bloquer : ce test bloque.
export const LibelleRelie: Story = {
  args: { label: "Pilotage de l'aéronef", options },
  play: async ({ canvasElement }) => {
    const groupe = within(canvasElement).getByRole('radiogroup', { name: "Pilotage de l'aéronef" })
    await expect(groupe).toBeTruthy()
  },
}
