import type { Meta, StoryObj } from '@storybook/react-vite'
import { Calculator } from '../src/interactions'
import { expect, userEvent, within } from 'storybook/test'

const meta = { title: 'Learning/Satoshi Converter', component: Calculator,
  args: { lang: 'pt', fee: false },
  render: args => args.fee ? <div className="chapter chapter-5 wallet-chapter"><div className="wallet-fees"><Calculator {...args}/></div></div> : <div className="chapter chapter-2"><div className="chapter-two-split"><Calculator {...args}/></div></div>,
  argTypes: { lang: { control: 'inline-radio', options: ['pt', 'en'] } },
  parameters: { docs: { description: { component: 'Real converter and fee simulation. Synthetic quantities only. Activity state persists within a document; open individual stories in a fresh iframe for independent QA.' } } },
} satisfies Meta<typeof Calculator>
export default meta
type Story = StoryObj<typeof meta>
export const Portuguese: Story = {}
export const English: Story = { args: { lang: 'en' } }
export const InvalidInput: Story = { play: async ({ canvasElement }) => {
  const canvas = within(canvasElement)
  const input = canvas.getByRole('textbox')
  await userEvent.clear(input)
  await userEvent.type(input, 'abc')
  await expect(input).toHaveAttribute('aria-invalid', 'true')
  await expect(canvas.getByRole('status')).toBeVisible()
  await userEvent.clear(input)
  await userEvent.type(input, '1000')
  await expect(input).toHaveAttribute('aria-invalid', 'false')
} }
export const FeeSimulation: Story = { args: { fee: true, lang: 'en' }, play: async ({canvasElement}) => {
  const canvas = within(canvasElement)
  const input = canvas.getByRole('textbox')
  await userEvent.clear(input)
  await userEvent.type(input, '10000')
  await userEvent.click(canvas.getByRole('button', {name: /higher/i}))
  await expect(canvas.getByRole('slider')).toHaveValue('20')
  await expect(canvas.getByText('2,800 sats')).toBeVisible()
} }
