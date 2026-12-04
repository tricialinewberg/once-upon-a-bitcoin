import type { Meta, StoryObj } from '@storybook/react-vite'
import { AudioFixture } from './fixtures'
import { expect, userEvent, within } from 'storybook/test'
const meta={title:'Audio/Chapter Player',component:AudioFixture,args:{lang:'pt'}} satisfies Meta<typeof AudioFixture>
export default meta
type Story=StoryObj<typeof meta>
export const Closed:Story={}
export const OpenPT:Story={play:async({canvasElement})=>{const c=within(canvasElement);const trigger=c.getByRole('button',{name:'Ouvir capítulo'});await userEvent.click(trigger);await expect(trigger).toHaveAttribute('aria-expanded','true');await expect(c.getByLabelText('Velocidade')).toHaveValue('1');await expect(c.getByRole('button',{name:'Parar'})).toBeDisabled()}}
export const OpenEN:Story={args:{lang:'en'},play:async({canvasElement})=>{const c=within(canvasElement);const trigger=c.getByRole('button',{name:'Listen to chapter'});await userEvent.click(trigger);await expect(trigger).toHaveAttribute('aria-expanded','true');await userEvent.selectOptions(c.getByLabelText('Speed'),'1.25');await expect(c.getByLabelText('Speed')).toHaveValue('1.25')}}
