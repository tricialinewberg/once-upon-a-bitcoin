import type { Meta, StoryObj } from '@storybook/react-vite'
import { ChapterArt } from '../src/ChapterArt'
const meta = { title: 'Artwork/Chapter Art', component: ChapterArt, args: { kind: 'key', alt: 'Illustration of a key', eager: true },
  argTypes: { kind: { control: 'select', options: ['coin','key','globe','lock','clock','document','block','pizza','safe','wallet','shield','recovery-card','peer-network'] } },
} satisfies Meta<typeof ChapterArt>
export default meta
type Story = StoryObj<typeof meta>
export const Informative: Story = {}
export const Decorative: Story = { args: { kind: 'wallet', alt: '' } }
export const PeerNetwork: Story = { args: { kind: 'peer-network', alt: 'Peer-to-peer network' } }
