import type { Meta, StoryObj } from '@storybook/react-vite'
import { Checklist } from '../src/interactions'
const meta = { title: 'Learning/Readiness Checklist', component: Checklist, args: { lang: 'pt' },
  argTypes: { lang: { control: 'inline-radio', options: ['pt','en'] } },
  parameters: { docs: { description: { component: 'Real readiness checklist. Session storage may persist choices; use a fresh browser context for tests. Completion is not a claim of financial readiness.' } } },
} satisfies Meta<typeof Checklist>
export default meta
type Story = StoryObj<typeof meta>
export const Portuguese: Story = {}
export const English: Story = { args: { lang: 'en' } }
