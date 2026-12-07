import type { Meta, StoryObj } from '@storybook/vue3'
import { expect, userEvent, within } from 'storybook/test'
import WpTextDiff from './WpTextDiff.vue'

// Fictitious SORA-like prose, never a real operator's text.
const INTRO = 'L’opération consiste en des prises de vue d’une parcelle agricole fictive, en vue directe, à une hauteur maximale de 120 mètres.'
const MITIGATION = 'Le télépilote vérifie avant chaque vol que la zone d’évolution est dégagée, que la zone tampon de 50 mètres est balisée ' +
  'par des cônes et que les tiers présents ont été informés du déroulement de la mission. En cas de vent moyen supérieur à 10 m/s ' +
  'ou de rafales supérieures à 15 m/s mesurées sur site, le vol est reporté sans délai et l’exploitant consigne la décision dans le journal.'
const EMERGENCY = 'En cas de perte de liaison, l’aéronef exécute un retour automatique au point de décollage à une hauteur de 60 mètres.'
const MAINTENANCE = 'La maintenance suit le programme du constructeur ; chaque intervention est tracée dans le carnet de l’aéronef.'
const TRAINING = 'Chaque télépilote justifie d’une formation pratique de l’exploitant et d’un entraînement récent sur le modèle utilisé.'

const BEFORE = [INTRO, MITIGATION, EMERGENCY].join('\n\n')

const meta: Meta<typeof WpTextDiff> = {
  title: 'Components/WpTextDiff',
  component: WpTextDiff,
  tags: ['autodocs'],
  args: {
    before: BEFORE,
    after: BEFORE.replace('vérifie', 'contrôle'),
    beforeLabel: 'Avant',
    afterLabel: 'Après',
    layout: 'auto',
    collapseUnchanged: true,
  },
  argTypes: {
    layout: { control: 'inline-radio', options: ['auto', 'split', 'unified'] },
  },
  parameters: {
    a11y: { test: 'error' },
    docs: {
      description: {
        component:
          'Word-by-word comparison of two versions of a prose text (SORA, MANEX paragraphs), as GitHub’s rich diff ' +
          'shows prose. Two columns from 720px of component width, one column below. Removed words in `<del>` ' +
          '(struck through, red), added words in `<ins>` (underlined, green), each preceded by a visually hidden ' +
          '"supprimé : " / "ajouté : ". Runs of unchanged paragraphs fold into a button. Relies on `diff` (jsdiff), ' +
          'the only runtime dependency of the design system: load the component lazily where it is used.',
      },
    },
  },
  render: args => ({
    components: { WpTextDiff },
    setup: () => ({ args }),
    template: '<div style="width: 960px; max-width: none"><WpTextDiff v-bind="args" /></div>',
  }),
}
export default meta

type Story = StoryObj<typeof WpTextDiff>

const region = (el: HTMLElement, name: string) => within(el).getByRole('region', { name })
const changes = (el: HTMLElement, selector: 'del' | 'ins') => [...el.querySelectorAll(selector)].map(n => n.textContent?.replace(/\u00a0/g, ' '))

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const before = region(canvasElement, 'Avant')
    const after = region(canvasElement, 'Après')
    // Only the changed word is highlighted, each on its own side, announced by its hidden prefix.
    await expect(changes(before, 'del')).toEqual(['supprimé : vérifie'])
    await expect(changes(before, 'ins')).toEqual([])
    await expect(changes(after, 'ins')).toEqual(['ajouté : contrôle'])
    await expect(changes(after, 'del')).toEqual([])
    // The unchanged paragraphs around are folded.
    const folds = within(canvasElement).getAllByRole('button', { name: 'Paragraphes identiques : 1' })
    await expect(folds).toHaveLength(2)
    for (const b of folds) await expect(b).toHaveAttribute('aria-expanded', 'false')
    await expect(canvasElement).not.toHaveTextContent('perte de liaison')
  },
}

export const ParagraphAdded: Story = {
  args: {
    before: [INTRO, MITIGATION].join('\n\n'),
    after: [INTRO, MITIGATION, TRAINING].join('\n\n'),
    collapseUnchanged: false,
  },
  play: async ({ canvasElement }) => {
    const before = region(canvasElement, 'Avant')
    const after = region(canvasElement, 'Après')
    await expect(changes(after, 'ins')).toEqual([`ajouté : ${TRAINING}`])
    await expect(changes(before, 'del')).toEqual([])
    // The old side keeps an empty cell in front of the new paragraph.
    await expect(before.querySelectorAll('.wp-text-diff__cell--empty')).toHaveLength(1)
  },
}

export const FirstVersion: Story = {
  args: { before: '', after: [INTRO, MITIGATION].join('\n\n') },
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('del')).toHaveLength(0)
    await expect(changes(region(canvasElement, 'Après'), 'ins')).toEqual([`ajouté : ${INTRO}`, `ajouté : ${MITIGATION}`])
  },
}

export const Identical: Story = {
  args: { before: BEFORE, after: `\n${BEFORE}\n` },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).getByText('Les deux versions sont identiques.')).toBeVisible()
    await expect(canvasElement.querySelectorAll('del, ins')).toHaveLength(0)
    await expect(within(canvasElement).getByRole('button', { name: 'Paragraphes identiques : 3' })).toBeVisible()
  },
}

export const Unified: Story = {
  args: {
    layout: 'unified',
    after: BEFORE.replace('vérifie', 'contrôle').replace('50 mètres', '30 mètres'),
    collapseUnchanged: false,
  },
  play: async ({ canvasElement }) => {
    await expect(within(canvasElement).queryByRole('region')).toBeNull()
    // Reading order: each removal right before its replacement.
    const marks = [...canvasElement.querySelectorAll('del, ins')].map(n => `${n.tagName.toLowerCase()}:${n.textContent?.replace(/\u00a0/g, " ")}`)
    await expect(marks).toEqual([
      'del:supprimé : vérifie', 'ins:ajouté : contrôle',
      'del:supprimé : 50', 'ins:ajouté : 30',
    ])
    // Colour is not the only cue: struck through and underlined.
    await expect(getComputedStyle(canvasElement.querySelector('del')!).textDecorationLine).toBe('line-through')
    await expect(getComputedStyle(canvasElement.querySelector('ins')!).textDecorationLine).toBe('underline')
  },
}

export const NarrowAuto: Story = {
  render: args => ({
    components: { WpTextDiff },
    setup: () => ({ args }),
    template: '<div style="width: 400px"><WpTextDiff v-bind="args" /></div>',
  }),
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelector('.wp-text-diff--unified')).not.toBeNull()
    await expect(within(canvasElement).queryByRole('region')).toBeNull()
    await expect(changes(canvasElement, 'del')).toEqual(['supprimé : vérifie'])
  },
}

export const Collapsed: Story = {
  args: {
    before: [INTRO, MITIGATION, EMERGENCY, MAINTENANCE, TRAINING].join('\n\n'),
    after: [INTRO.replace('120', '100'), MITIGATION, EMERGENCY, MAINTENANCE, TRAINING.replace('récent', 'de moins de 90 jours')].join('\n\n'),
  },
  play: async ({ canvasElement }) => {
    const fold = within(canvasElement).getByRole('button', { name: 'Paragraphes identiques : 3' })
    await expect(fold).toHaveAttribute('aria-expanded', 'false')
    await expect(canvasElement).not.toHaveTextContent('carnet de l’aéronef')
    await userEvent.click(fold)
    await expect(fold).toHaveAttribute('aria-expanded', 'true')
    // Expanded on both sides, in front of each other.
    await expect(region(canvasElement, 'Avant')).toHaveTextContent('carnet de l’aéronef')
    await expect(region(canvasElement, 'Après')).toHaveTextContent('carnet de l’aéronef')
    await userEvent.click(fold)
    await expect(canvasElement).not.toHaveTextContent('carnet de l’aéronef')
  },
}

export const Dark: Story = {
  args: {
    after: [INTRO, MITIGATION.replace('vérifie', 'contrôle'), EMERGENCY, TRAINING].join('\n\n'),
  },
  parameters: { backgrounds: { default: 'dark' } },
  decorators: [() => ({ template: '<div data-theme="dark" style="background: var(--wp-color-dark-bg); padding: 16px; --wp-color-text: #fff; --wp-color-text-sub: #c9cdd6; --wp-color-border: rgba(255,255,255,0.16); --wp-color-hover: rgba(255,255,255,0.08);"><story /></div>' })],
  play: async ({ canvasElement }) => {
    await expect(changes(region(canvasElement, 'Après'), 'ins')).toEqual(['ajouté : contrôle', `ajouté : ${TRAINING}`])
  },
}
