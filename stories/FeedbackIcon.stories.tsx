import type { Meta, StoryObj } from '@storybook/react-vite'
import { FeedbackIcon } from '../src/FeedbackIcon'
const meta = { title: 'Feedback/Icons', component: FeedbackIcon, args: { kind: 'success' },
  argTypes: { kind: { control: 'select', options: ['success','error','shield-x','x'] } },
  render: args => <p style={{display:'flex',alignItems:'center',gap:8}}><FeedbackIcon {...args}/><span>{args.kind === 'success' ? 'Correct' : 'Review this choice'}</span></p>
} satisfies Meta<typeof FeedbackIcon>
export default meta
type Story = StoryObj<typeof meta>
export const Success: Story = {}
export const Error: Story = { args: { kind: 'error' } }
export const Shield: Story = { args: { kind: 'shield-x' } }
export const Cross: Story = { args: { kind: 'x' } }
