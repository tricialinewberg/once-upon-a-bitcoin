import type { Meta, StoryObj } from '@storybook/react-vite'
import { Emphasis, Prose } from '../src/editorial'
const meta = { title: 'Editorial/Prose', component: Prose, args: { copy: 'Bitcoin is a network. **Knowledge is the key.**\n\n- Understand\n- Visualize\n- Practice' } } satisfies Meta<typeof Prose>
export default meta
type Story = StoryObj<typeof meta>
export const Reading: Story = {}
export const Accent: Story = { render: () => <h2><Emphasis text="Understand Bitcoin." /></h2> }
