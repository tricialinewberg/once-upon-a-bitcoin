import type { Meta, StoryObj } from '@storybook/react-vite'
import { TimelineArt } from '../src/TimelineArt'
const meta = { title: 'Artwork/Timeline illustrations', component: TimelineArt,
  args: { kind: 'document', year: 2008, lang: 'en' },
  argTypes: { lang: { control: 'inline-radio', options: ['pt','en'] } },
  render: args => <figure className="chapter-object"><TimelineArt {...args}/><figcaption>{args.year}</figcaption></figure>,
} satisfies Meta<typeof TimelineArt>
export default meta
type Story = StoryObj<typeof meta>
export const WhitePaper: Story = {}
export const Pizza: Story = { args: { kind:'pizza', year:2010 } }
export const HalvingPortuguese: Story = { args: { kind:'halving', year:2024,lang:'pt' } }
export const HalvingEnglish: Story = { args: { kind:'halving', year:2024 } }
