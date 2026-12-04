import type { Meta, StoryObj } from '@storybook/react-vite'
import { FeedbackIcon } from '../src/FeedbackIcon'
const meta={title:'Feedback/Outcome Icon',component:FeedbackIcon,parameters:{layout:'centered'},args:{kind:'success'},render:args=><span style={{display:'inline-flex',alignItems:'center',gap:8,color:args.kind==='success'?'#237a45':'#b42318'}}><FeedbackIcon {...args}/>{args.kind==='success'?'Correct response':'Unsafe response'}</span>} satisfies Meta<typeof FeedbackIcon>
export default meta
type Story=StoryObj<typeof meta>
export const Success:Story={}
export const Error:Story={args:{kind:'error'}}
export const Shield:Story={args:{kind:'shield-x'}}
export const Cross:Story={args:{kind:'x'}}
