import type { Meta, StoryObj } from '@storybook/react-vite'
import { ChapterExcerpt } from './fixtures'
const meta={title:'Screens/Chapter Excerpts',component:ChapterExcerpt,args:{lang:'pt',index:1},parameters:{a11y:{test:'todo'}}} satisfies Meta<typeof ChapterExcerpt>
export default meta
type Story=StoryObj<typeof meta>
export const ChapterI:Story={}
export const ChapterII:Story={args:{index:2}}
export const ChapterIII:Story={args:{index:3}}
export const ChapterIV:Story={args:{index:4}}
export const ChapterV:Story={args:{index:5}}
export const ChapterVI:Story={args:{index:6}}
export const ChapterVII:Story={args:{index:7}}
export const ChapterIEnglish:Story={args:{lang:'en'}}
export const ChapterIIEnglish:Story={args:{lang:'en',index:2}}
export const ChapterIIIEnglish:Story={args:{lang:'en',index:3}}
export const ChapterIVEnglish:Story={args:{lang:'en',index:4}}
export const ChapterVEnglish:Story={args:{lang:'en',index:5}}
export const ChapterVIEnglish:Story={args:{lang:'en',index:6}}
export const ChapterVIIEnglish:Story={args:{lang:'en',index:7}}
