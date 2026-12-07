import type { Meta, StoryObj } from '@storybook/vue3'
import { ref } from 'vue'
import { expect, userEvent, waitFor, within } from 'storybook/test'
import WpCombobox from './WpCombobox.vue'
import type { WpComboboxOption } from './filter'

// Fictitious catalogue shaped like the drone models of the app.
const MODELS: WpComboboxOption[] = [
  { value: 'agras', label: 'Agras T40' },
  { value: 'air3', label: 'Air 3' },
  { value: 'm4d', label: 'Matrice 4D', keywords: ['M4D'] },
  { value: 'm4e', label: 'Matrice 4E', keywords: ['M4E', 'Matrice 4 Enterprise'] },
  { value: 'm4t', label: 'Matrice 4T' },
  { value: 'm400', label: 'Matrice 400', keywords: ['M400', 'Matrice 400 RTK'] },
  { value: 'mini4', label: 'Mini 4 Pro', keywords: ['Mini Pro 4'] },
  { value: 'mini5', label: 'Mini 5 Pro', keywords: ['Mini Pro 5'] },
  { value: 'p4', label: 'Phantom 4', keywords: ['P4'] },
  { value: 'p4rtk', label: 'Phantom 4 RTK', keywords: ['P4 RTK'] },
  { value: 'old', label: 'Phantom 3 Advanced', disabled: true },
]

const meta: Meta<typeof WpCombobox> = {
  title: 'Components/WpCombobox',
  component: WpCombobox,
  tags: ['autodocs'],
  args: {
    label: 'Modèle',
    placeholder: 'Tapez le début du nom…',
    options: MODELS,
    required: false,
    disabled: false,
  },
  parameters: {
    a11y: { test: 'error' },
    docs: {
      description: {
        component:
          'Searchable single choice (WAI-ARIA APG Combobox, list autocomplete). Typing filters on every ' +
          'word, in any order, ignoring accents and case, and on `keywords` (aliases): the matching alias ' +
          'is shown under the option. Arrow keys, Enter, Escape. The value is always one of the options.',
      },
    },
  },
  render: args => ({
    components: { WpCombobox },
    setup() {
      const value = ref(args.modelValue ?? '')
      return { args, value }
    },
    template: '<div style="max-width: 360px; min-height: 380px"><WpCombobox v-bind="args" v-model="value" /><p data-testid="value" style="margin-top: 12px; font-size: 12px">valeur : {{ value || "(vide)" }}</p></div>',
  }),
}
export default meta

type Story = StoryObj<typeof WpCombobox>

const box = (el: HTMLElement) => within(el).getByRole('combobox')
const shownValue = (el: HTMLElement) => within(el).getByTestId('value')

export const Default: Story = {}

export const Preselected: Story = { args: { modelValue: 'm4e' } }

export const TypeToFilter: Story = {
  play: async ({ canvasElement }) => {
    const input = box(canvasElement)
    await userEvent.type(input, 'mat 4')
    const list = within(canvasElement).getByRole('listbox')
    await waitFor(() => expect(within(list).getAllByRole('option').map(o => o.querySelector('.wp-combobox__option-label')?.textContent)).toEqual(['Matrice 4D', 'Matrice 4E', 'Matrice 4T', 'Matrice 400']))
    await expect(input).toHaveAttribute('aria-expanded', 'true')
  },
}

export const FindByAlias: Story = {
  play: async ({ canvasElement }) => {
    const input = box(canvasElement)
    await userEvent.type(input, 'm400')
    const option = await within(canvasElement).findByRole('option', { name: /Matrice 400/ })
    await expect(option).toHaveTextContent('aussi appelé « M400 »')
    await userEvent.keyboard('{Enter}')
    await expect(shownValue(canvasElement)).toHaveTextContent('valeur : m400')
    await expect(input).toHaveValue('Matrice 400')
    await expect(input).toHaveAttribute('aria-expanded', 'false')
  },
}

export const KeyboardOnly: Story = {
  play: async ({ canvasElement }) => {
    const input = box(canvasElement)
    await userEvent.click(input)
    await userEvent.keyboard('{Escape}')
    await expect(input).toHaveAttribute('aria-expanded', 'false')
    await userEvent.keyboard('{ArrowDown}')
    await expect(input).toHaveAttribute('aria-expanded', 'true')
    await userEvent.keyboard('{ArrowDown}{ArrowDown}')
    const activeId = input.getAttribute('aria-activedescendant')
    await expect(activeId).toBeTruthy()
    await expect(canvasElement.ownerDocument.getElementById(activeId!)).toHaveTextContent('Matrice 4D')
    await userEvent.keyboard('{Enter}')
    await expect(shownValue(canvasElement)).toHaveTextContent('valeur : m4d')
  },
}

export const DisabledOptionSkipped: Story = {
  play: async ({ canvasElement }) => {
    const input = box(canvasElement)
    await userEvent.type(input, 'phantom')
    await userEvent.keyboard('{ArrowUp}')
    const active = canvasElement.ownerDocument.getElementById(input.getAttribute('aria-activedescendant')!)
    // ArrowUp wraps to the last enabled option, never to the disabled one.
    await expect(active).toHaveTextContent('Phantom 4 RTK')
  },
}

export const NoFreeText: Story = {
  args: { modelValue: 'air3' },
  play: async ({ canvasElement }) => {
    const input = box(canvasElement)
    await userEvent.clear(input)
    await userEvent.type(input, 'xyz')
    await expect(within(canvasElement).getByText('Aucun résultat')).toBeVisible()
    await userEvent.tab()
    // Leaving with text that matches nothing restores the current value.
    await expect(input).toHaveValue('Air 3')
    await expect(shownValue(canvasElement)).toHaveTextContent('valeur : air3')
  },
}

export const ClearWhenEmptied: Story = {
  args: { modelValue: 'air3' },
  play: async ({ canvasElement }) => {
    const input = box(canvasElement)
    await userEvent.clear(input)
    await userEvent.tab()
    await expect(shownValue(canvasElement)).toHaveTextContent('valeur : (vide)')
  },
}

export const RequiredKeepsValue: Story = {
  args: { modelValue: 'air3', required: true },
  play: async ({ canvasElement }) => {
    const input = box(canvasElement)
    await userEvent.clear(input)
    await userEvent.tab()
    await expect(shownValue(canvasElement)).toHaveTextContent('valeur : air3')
    await expect(input).toHaveValue('Air 3')
  },
}

export const MouseChoice: Story = {
  play: async ({ canvasElement }) => {
    const input = box(canvasElement)
    await userEvent.type(input, 'mini')
    await userEvent.click(await within(canvasElement).findByRole('option', { name: /Mini 5 Pro/ }))
    await expect(shownValue(canvasElement)).toHaveTextContent('valeur : mini5')
    await expect(input).toHaveFocus()
  },
}

export const WithError: Story = { args: { error: 'Modèle obligatoire', required: true } }

export const Disabled: Story = { args: { disabled: true, modelValue: 'm4t' } }

export const Dark: Story = {
  parameters: { backgrounds: { default: 'dark' } },
  decorators: [() => ({ template: '<div style="--wp-color-input-bg: rgba(255,255,255,0.04); --wp-color-input-text: #fff; --wp-color-text: #fff; --wp-color-text-sub: #c9cdd6; --wp-color-border: rgba(255,255,255,0.16); --wp-color-surface: #18223a; --wp-color-hover: rgba(255,255,255,0.08);"><story /></div>' })],
  play: async ({ canvasElement }) => {
    await userEvent.type(box(canvasElement), 'mat')
    await expect(within(canvasElement).getByRole('listbox')).toBeVisible()
  },
}

const COUNTRIES: WpComboboxOption[] = [
  { value: 'FR', label: 'France', group: 'Pays de l’EASA', keywords: ['FR'] },
  { value: 'DE', label: 'Allemagne', group: 'Pays de l’EASA', keywords: ['DE', 'Deutschland'] },
  { value: 'ES', label: 'Espagne', group: 'Pays de l’EASA', keywords: ['ES', 'España'] },
  { value: 'CA', label: 'Canada', group: 'Amérique du Nord', keywords: ['CA'] },
  { value: 'US', label: 'États-Unis', group: 'Amérique du Nord', keywords: ['US', 'USA'] },
  { value: 'MA', label: 'Maroc', group: 'Autres pays', keywords: ['MA'] },
]

export const Grouped: Story = {
  args: { label: 'Pays', options: COUNTRIES, placeholder: 'Tapez le début du pays…' },
  play: async ({ canvasElement }) => {
    const input = box(canvasElement)
    await userEvent.click(input)
    await expect(within(canvasElement).getByText('Amérique du Nord')).toBeVisible()
    await userEvent.type(input, 'deutsch')
    const list = within(canvasElement).getByRole('listbox')
    await expect(within(list).getAllByRole('option')).toHaveLength(1)
    await expect(within(list).getByText('Pays de l’EASA')).toBeVisible()
    await expect(within(list).queryByText('Amérique du Nord')).toBeNull()
    await userEvent.keyboard('{Enter}')
    await expect(shownValue(canvasElement)).toHaveTextContent('valeur : DE')
  },
}

export const TypingReplacesTheValue: Story = {
  args: { modelValue: 'm4t' },
  play: async ({ canvasElement }) => {
    const input = box(canvasElement)
    await userEvent.click(input)
    await userEvent.keyboard('mini')
    // The current label is selected on focus: typing replaces it, it is not appended.
    await expect(input).toHaveValue('mini')
    await expect(within(canvasElement).getByRole('option', { name: /Mini 4 Pro/ })).toBeVisible()
  },
}

export const TabIntoReplaces: Story = {
  args: { modelValue: 'm4t' },
  play: async ({ canvasElement }) => {
    const input = box(canvasElement)
    input.focus()
    await userEvent.keyboard('air')
    await expect(input).toHaveValue('air')
  },
}
