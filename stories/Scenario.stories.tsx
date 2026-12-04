import type { Meta, StoryObj } from '@storybook/react-vite'
import { Scenario } from '../src/interactions'
import { ChapterContext } from './fixtures'
import { expect, userEvent, within } from 'storybook/test'
const meta={title:'Learning/Scenario',component:Scenario,args:{lang:'pt',kind:'storage'},render:args=><ChapterContext lang={args.lang} index={args.kind==='scam'?6:4}><Scenario {...args}/></ChapterContext>} satisfies Meta<typeof Scenario>
export default meta
type Story=StoryObj<typeof meta>
export const BackupPT:Story={play:async ({canvasElement})=>{const c=within(canvasElement);await userEvent.click(c.getByRole('radio',{name:'Em um local físico protegido'}));await expect(c.getByText('Resposta correta')).toBeVisible()}}
export const BackupUnsafeEN:Story={args:{lang:'en'},play:async ({canvasElement})=>{const c=within(canvasElement);const radio=c.getByRole('radio',{name:'In the cloud'});await userEvent.click(radio);await expect(radio).toBeChecked()}}
export const DeviceLoss:Story={args:{kind:'loss'},play:async ({canvasElement})=>{const c=within(canvasElement);await userEvent.click(c.getByRole('radio',{name:'Não, estava apenas no celular'}));await expect(c.getByText('Resposta insegura')).toBeVisible()}}
export const Scam:Story={args:{kind:'scam'},play:async ({canvasElement})=>{const c=within(canvasElement);await userEvent.click(c.getByRole('radio',{name:'Encerraria a conversa e procuraria o suporte oficial.'}));await expect(c.getByText('Resposta correta')).toBeVisible()}}
