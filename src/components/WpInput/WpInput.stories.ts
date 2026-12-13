import type { Meta, StoryObj } from '@storybook/vue3'
import { expect, within } from 'storybook/test'
import WpInput from './WpInput.vue'

const meta: Meta<typeof WpInput> = {
  title: 'Components/WpInput',
  component: WpInput,
  tags: ['autodocs'],
  argTypes: {
    type: { control: 'select', options: ['text', 'email', 'password', 'number'] },
  },
}
export default meta

type Story = StoryObj<typeof WpInput>

export const Default:  Story = { args: { label: 'Nom de la mission', placeholder: 'Ex: Inspection A47' } }
export const WithHint: Story = { args: { label: 'Zone de vol', placeholder: '48.8566° N, 2.3522° E', hint: 'Format: latitude° N/S, longitude° E/W' } }
export const WithError: Story = { args: { label: 'Référence client', modelValue: 'REF-INVALID', error: 'Format invalide — utilisez REF-AAAA-XXXXX.' } }
export const Disabled: Story = { args: { label: 'Altitude maximale', modelValue: '120 m (limité par SORA)', disabled: true } }

export const Password: Story = { args: { label: 'Mot de passe', type: 'password', modelValue: 'S3cr3t!', placeholder: '••••••••' } }

export const Dark: Story = {
  args: { label: 'Nom de la mission', placeholder: 'Ex: Inspection A47' },
  parameters: { backgrounds: { default: 'dark' } },
}

// A dark consumer must set --wp-scheme, otherwise the browser draws its autofill
// background and native pickers light — on this surface that hides the reveal icon.
export const PasswordOnDark: Story = {
  args: { label: 'Mot de passe', type: 'password', modelValue: 'S3cr3t!' },
  parameters: { backgrounds: { default: 'dark' } },
  decorators: [() => ({ template: '<div style="--wp-scheme: dark; --wp-color-input-bg: rgba(255,255,255,0.04); --wp-color-input-text: #fff; --wp-color-text-sub: #f2f2f7; --wp-color-border: rgba(255,255,255,0.08);"><story /></div>' })],
}

// ⚠️ Le libellé doit nommer le champ : sans ce lien, un lecteur d'écran annonce un champ sans nom
// (WCAG 1.3.1 et 4.1.2). Le contrôle d'accessibilité de Storybook avertit sans bloquer : ce test bloque.
export const LibelleRelie: Story = {
  args: { label: 'Zone de vol', hint: 'Latitude et longitude' },
  play: async ({ canvasElement }) => {
    const champ = within(canvasElement).getByLabelText('Zone de vol')
    await expect(champ.tagName).toBe('INPUT')
    await expect(canvasElement.querySelector(`#${champ.getAttribute('aria-describedby')}`)?.textContent).toContain('Latitude')
  },
}
