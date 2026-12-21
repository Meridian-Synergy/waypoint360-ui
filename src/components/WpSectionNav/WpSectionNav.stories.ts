import type { Meta, StoryObj } from '@storybook/vue3'
import WpSectionNav from './WpSectionNav.vue'

const meta: Meta<typeof WpSectionNav> = {
  title: 'Components/WpSectionNav',
  component: WpSectionNav,
  tags: ['autodocs'],
}
export default meta

type Story = StoryObj<typeof WpSectionNav>

const ITEMS = [
  { id: 'demo-site', label: 'Lieu', state: 'done' as const },
  { id: 'demo-map', label: 'Carte de l’intervention' },
  { id: 'demo-aircraft', label: 'Aéronefs', state: 'missing' as const },
  { id: 'demo-file', label: 'Dossier de préparation' },
]

/** Long page with four sections and the outline on the right. */
export const Default: Story = {
  render: () => ({
    components: { WpSectionNav },
    setup: () => ({ items: ITEMS }),
    template: `
      <div style="display:flex;gap:24px;align-items:flex-start">
        <div style="flex:1">
          <section v-for="i in items" :id="i.id" :key="i.id" style="height:600px;border-bottom:1px solid #ddd"><h2>{{ i.label }}</h2></section>
        </div>
        <WpSectionNav :items="items" title="Sur cette page" :offset="16" storage-key="story-section-nav" />
      </div>`,
  }),
}
