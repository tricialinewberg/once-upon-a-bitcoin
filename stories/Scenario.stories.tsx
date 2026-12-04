import type { Meta, StoryObj } from '@storybook/react-vite'
import { Scenario } from '../src/interactions'
const meta = { title: 'Learning/Scenarios', component: Scenario,
  args: { lang: 'pt', kind: 'storage' },
  argTypes: { lang: { control: 'inline-radio', options: ['pt', 'en'] }, kind: { control: 'select', options: ['storage', 'loss', 'scam'] } },
  parameters: { docs: { description: { component: 'Production radio-group choices, localized feedback and live announcements. Use a fresh iframe for independent state.' } } },
} satisfies Meta<typeof Scenario>
export default meta
type Story = StoryObj<typeof meta>
export const Custody: Story = {}
export const DeviceLoss: Story = { args: { kind: 'loss' } }
export const ScamAwareness: Story = { args: { kind: 'scam', lang: 'en' } }
