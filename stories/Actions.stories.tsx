import type { Meta, StoryObj } from '@storybook/react-vite'
import { SignatureCTA } from '../src/SignatureCTA'

const meta = { title: 'Actions/Signature CTA', component: SignatureCTA,
  parameters: { docs: { description: { component: 'Production LinkProps component. Navigation only: do not invent loading or disabled states. Keyboard focus uses the production CSS.' } } },
  args: { to: '/chapter/1', children: 'Começar a jornada' }
} satisfies Meta<typeof SignatureCTA>
export default meta
type Story = StoryObj<typeof meta>
export const Portuguese: Story = { parameters: { locale: 'pt' } }
export const English: Story = { args: { children: 'Start the journey' } }
