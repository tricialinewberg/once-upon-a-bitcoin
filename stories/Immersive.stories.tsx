import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import Experience from '../src/experience/Experience'
import { Locale } from './fixtures'
import type { Language } from '../src/content'
function Fixture({lang}: {lang:Language}) {
  const [language,setLanguage]=useState(lang)
  return <Locale lang={language}><Experience lang={language} onLanguage={setLanguage}/></Locale>
}
const meta={title:'Immersive/Beyond the Pages',component:Fixture,args:{lang:'pt'},parameters:{a11y:{test:'todo'},docs:{description:{component:'Actual production immersive runtime. Use reduced motion or GPU-capable browser. Narration depends on installed voices. No autoplay.'}}}} satisfies Meta<typeof Fixture>
export default meta
type Story=StoryObj<typeof meta>
export const Portuguese:Story={}
export const English:Story={args:{lang:'en'}}
