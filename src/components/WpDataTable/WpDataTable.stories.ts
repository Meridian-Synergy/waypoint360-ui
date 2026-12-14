import type { Meta, StoryObj } from '@storybook/vue3'
import { expect, userEvent, within } from 'storybook/test'
import WpDataTable from './WpDataTable.vue'

const meta: Meta<typeof WpDataTable> = {
  title: 'Components/WpDataTable',
  component: WpDataTable,
  tags: ['autodocs'],
}
export default meta

type Story = StoryObj<typeof WpDataTable>

const columns = [
  { key: 'name', label: 'Nom', grow: true },
  { key: 'city', label: 'Lieu' },
  { key: 'flights', label: 'Vols', numeric: true },
  { key: 'actions', actions: true },
]

const rows = [
  { id: '1', name: '@DRONE', city: 'Boulogne-Billancourt', flights: 128 },
  { id: '2', name: 'AÉRO DRONE', city: 'Toulouse', flights: 42 },
  { id: '3', name: 'AIRLAB INNOVATIONS ET DRONES', city: 'Budelière', flights: 7 },
]

export const Standard: Story = {
  args: { columns, rows, emptyLabel: 'Aucun résultat' },
  render: (args) => ({
    components: { WpDataTable },
    setup: () => ({ args }),
    template: `
      <WpDataTable v-bind="args">
        <template #cell-actions>
          <button type="button">Modifier</button>
        </template>
      </WpDataTable>`,
  }),
}

/** Quand le tableau partage déjà une carte : une carte dans une carte se voit. */
export const SansSurface: Story = {
  args: { columns, rows, surface: false, emptyLabel: 'Aucun résultat' },
}

/** Rien à montrer n'est pas la même chose qu'un tableau vide et muet. */
export const Vide: Story = {
  args: { columns, rows: [], emptyLabel: 'Aucun club ne correspond à cette recherche.' },
}

export const Chargement: Story = {
  args: { columns, rows: [], loading: true, loadingLabel: 'Chargement…' },
}

/** Une ligne qui résume plusieurs éléments s'ouvre sur leur détail ; le bouton n'existe que là où il y a un détail. */
export const LignesDepliables: Story = {
  args: {
    columns: [{ key: 'name', label: 'Nom', grow: true }, { key: 'flights', label: 'Vols', numeric: true }],
    rows: [
      { id: '1', name: 'AÉRO DRONE', flights: 3, detail: ['12/12 · 24 min', '13/12 · 31 min', '13/12 · 9 min'] },
      { id: '2', name: 'AIRLAB', flights: 1, detail: [] },
    ],
    expandable: (row: Record<string, unknown>) => (row.detail as string[]).length > 1,
    expandLabel: 'Voir le détail',
  },
  render: (args) => ({
    components: { WpDataTable },
    setup: () => ({ args }),
    template: `
      <WpDataTable v-bind="args">
        <template #row-detail="{ row }">
          <ul style="margin:0;padding-left:16px"><li v-for="d in row.detail" :key="d">{{ d }}</li></ul>
        </template>
      </WpDataTable>`,
  }),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement)
    const toggles = canvas.getAllByRole('button', { name: 'Voir le détail' })
    await expect(toggles).toHaveLength(1)
    await expect(toggles[0]).toHaveAttribute('aria-expanded', 'false')
    await expect(canvas.queryByText('13/12 · 31 min')).toBeNull()
    await userEvent.click(toggles[0]!)
    await expect(toggles[0]).toHaveAttribute('aria-expanded', 'true')
    await expect(canvas.getByText('13/12 · 31 min')).toBeVisible()
    await userEvent.click(toggles[0]!)
    await expect(canvas.queryByText('13/12 · 31 min')).toBeNull()
  },
}
