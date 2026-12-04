import type { Meta, StoryObj } from '@storybook/react-vite'
import { useRef } from 'react'
import { ChapterAudio } from '../src/ChapterAudio'

function AudioExample({lang}: {lang:'pt'|'en'}) {
  const chapter = useRef<HTMLElement>(null)
  return <><ChapterAudio chapter={chapter} lang={lang}/><article ref={chapter}><h2>{lang==='pt'?'Conhecimento é a chave':'Knowledge is the key'}</h2><p>{lang==='pt'?'Leia no seu ritmo.':'Read at your own pace.'}</p></article></>
}
const meta = {title:'Audio/Chapter player',component:AudioExample,args:{lang:'pt'},
  argTypes:{lang:{control:'inline-radio',options:['pt','en']}},
  parameters:{docs:{description:{component:'Production ChapterAudio with a short synthetic reading fixture. Speech depends on browser and voice availability; text remains accessible.'}}}
} satisfies Meta<typeof AudioExample>
export default meta
type Story = StoryObj<typeof meta>
export const Portuguese: Story = {}
export const English: Story = {args:{lang:'en'}}
