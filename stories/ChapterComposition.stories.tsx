import type { Meta, StoryObj } from '@storybook/react-vite'
import { ChapterSix, ChapterSeven } from '../src/FinalChapters'
const meta = { title: 'Learning/Chapter Compositions', component: ChapterSix, args: { lang: 'pt' },
  argTypes: { lang: { control: 'inline-radio', options: ['pt','en'] } },
  parameters: { docs: { description: { component: 'Uses exported production chapter content, not copied UI. Full page navigation and sticky headers are tested in the published app, not this isolated canvas.' } } }
} satisfies Meta<typeof ChapterSix>
export default meta
type Story = StoryObj<typeof meta>
export const Security: Story = {}
export const ReadinessAndFAQ: Story = { args: { lang: 'en' }, render: args => <ChapterSeven {...args} /> }
