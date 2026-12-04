import type { Meta, StoryObj } from '@storybook/react-vite'
import { HeroVisual } from '../src/HeroVisual'
import { Network } from '../src/Network'
import { ScenePanel } from '../src/ScenePanel'

const meta = {
  title: 'Motion/Production visuals',
  parameters: { docs: { description: { component: 'Real motion components. Static fallback responds to the browser reduced-motion preference; live WebGL depends on the device. Use a real browser to verify playback.' } } },
  render: () => <HeroVisual label="Original Bitcoin book illustration" />,
} satisfies Meta
export default meta
type Story = StoryObj<typeof meta>
export const Hero: Story = {}
export const NetworkPortuguese: Story = { render: () => <Network lang="pt" />, parameters: { locale: 'pt' } }
export const NetworkEnglish: Story = { render: () => <Network lang="en" /> }
export const Coin: Story = { render: () => <ScenePanel kind="coin" lang="en" fallback="coin" /> }
