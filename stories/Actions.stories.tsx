import type { Meta, StoryObj } from '@storybook/react-vite'
import { SignatureCTA } from '../src/SignatureCTA'
const meta = { title:'Actions/Signature CTA',component:SignatureCTA, parameters:{layout:'centered'},args:{to:'/chapter/1',children:'Começar a aprender'} } satisfies Meta<typeof SignatureCTA>
export default meta
type Story=StoryObj<typeof meta>
export const Portuguese:Story={}
export const English:Story={args:{children:'Start learning'}}
