import type { Preview } from '@storybook/react-vite'
import { MemoryRouter } from 'react-router-dom'
import '@fontsource-variable/inter'
import '@fontsource-variable/manrope'
import '../src/style.css'
import '../src/editorial-layout.css'
import '../src/chapter.css'
import '../src/feature-navigation.css'
import '../src/experience/experience.css'

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    a11y: { test: 'todo' },
    options: { storySort: { order: ['Foundations','Actions','Feedback','Learning','Audio','Screens','Immersive'] } },
  },
  decorators: [(Story, context) => <MemoryRouter key={context.id} initialEntries={['/chapter/1']}><Story /></MemoryRouter>],
}
export default preview
