import type { Meta, StoryObj } from '@storybook/vue3'
import { expect, within } from 'storybook/test'
import WpSelect from './WpSelect.vue'

const meta: Meta<typeof WpSelect> = {
  title: 'Components/WpSelect',
  component: WpSelect,
  tags: ['autodocs'],
}
export default meta

type Story = StoryObj<typeof WpSelect>

const options = [
  { value: 'OUV', label: 'Catégorie ouverte' },
  { value: 'HSS', label: 'HSS' },
  { value: 'STSEM', label: 'STS européen' },
]

export const Default:  Story = { args: { label: 'Régime de vol', placeholder: 'Choisir…', options } }
export const Selected: Story = { args: { label: 'Régime de vol', modelValue: 'HSS', options } }
export const WithError: Story = { args: { label: 'Régime de vol', placeholder: 'Choisir…', options, error: 'Champ requis.' } }
export const Disabled: Story = { args: { label: 'Régime de vol', modelValue: 'OUV', options, disabled: true } }

// A dark consumer must set --wp-scheme, otherwise the browser draws the arrow and the
// option popup light — dark-on-dark arrow, white popup. Open the select to see it.
export const Dark: Story = {
  args: { label: 'Régime de vol', placeholder: 'Choisir…', options },
  parameters: { backgrounds: { default: 'dark' } },
  decorators: [() => ({ template: '<div style="--wp-scheme: dark; --wp-color-input-bg: rgba(255,255,255,0.04); --wp-color-input-text: #fff; --wp-color-text-sub: #f2f2f7; --wp-color-border: rgba(255,255,255,0.08);"><story /></div>' })],
}

// ⚠️ Le libellé doit nommer le champ : sans ce lien, un lecteur d'écran annonce un champ sans nom
// (WCAG 1.3.1 et 4.1.2). Le contrôle d'accessibilité de Storybook avertit sans bloquer : ce test bloque.
export const LibelleRelie: Story = {
  args: { label: 'Taille', options, error: 'Champ requis.' },
  play: async ({ canvasElement }) => {
    const champ = within(canvasElement).getByLabelText('Taille')
    await expect(champ.tagName).toBe('SELECT')
    await expect(champ.getAttribute('aria-invalid')).toBe('true')
    await expect(canvasElement.querySelector(`#${champ.getAttribute('aria-describedby')}`)?.textContent).toContain('requis')
  },
}
