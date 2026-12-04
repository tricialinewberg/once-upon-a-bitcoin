import type { Meta, StoryObj } from '@storybook/react-vite'
import { useEffect,useState } from 'react'
import { Checklist } from '../src/interactions'
import { ChapterContext } from './fixtures'
import type {Language} from '../src/content'
import { expect, userEvent, within } from 'storybook/test'
// Seed only the story iframe's session fixture; restore the previous value on unmount.
function Fixture({lang,checked=0}:{lang:Language;checked?:number}){
  const [ready,setReady]=useState(false)
  useEffect(()=>{const key='learning-checklist';const old=sessionStorage.getItem(key);sessionStorage.setItem(key,JSON.stringify(Array.from({length:10},(_,i)=>i<checked)));setReady(true);return()=>{if(old===null)sessionStorage.removeItem(key);else sessionStorage.setItem(key,old)}},[checked])
  return ready?<ChapterContext index={7} lang={lang}><Checklist lang={lang}/></ChapterContext>:null
}
const meta={title:'Learning/Readiness Checklist',component:Fixture,args:{lang:'pt',checked:0}} satisfies Meta<typeof Fixture>
export default meta
type Story=StoryObj<typeof meta>
export const Initial:Story={play:async({canvasElement})=>{const c=within(canvasElement);await expect(await c.findByRole('button',{name:'Reiniciar checklist'})).toBeDisabled()}}
export const Partial:Story={args:{checked:1}}
export const CompleteEN:Story={args:{lang:'en',checked:10},play:async({canvasElement})=>{const c=within(canvasElement);await expect(await c.findByText('10 of 10 concepts')).toBeVisible();await userEvent.click(c.getByRole('button',{name:'Reset checklist'}));await expect(c.getByText('0 of 10 concepts')).toBeVisible()}}
