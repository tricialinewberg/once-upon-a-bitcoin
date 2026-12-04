import type { Preview } from '@storybook/react-vite'
import '@fontsource-variable/inter'
import '@fontsource-variable/manrope'
import '../src/style.css'
import '../src/editorial-layout.css'
import '../src/chapter.css'
import '../src/feature-navigation.css'
import { MemoryRouter } from 'react-router-dom'
import { useEffect } from 'react'
import type { ReactNode } from 'react'

function LocaleFrame({ lang, children }: { lang: 'pt' | 'en'; children: ReactNode }) {
  useEffect(() => {
    const previous = document.documentElement.lang
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
    return () => { document.documentElement.lang = previous }
  }, [lang])
  return <main lang={lang === 'pt' ? 'pt-BR' : 'en'} style={{ padding: '1rem', maxWidth: '100%', minWidth: 0 }}>{children}</main>
}
const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    layout: 'fullscreen',
    docs: { story: { inline: false } },
    viewport: { options: {
      mobile: { name: 'Mobile · 390', styles: { width: '390px', height: '844px' } },
      desktop: { name: 'Desktop · 1440', styles: { width: '1440px', height: '900px' } },
    } },
  },
  decorators: [(Story, ctx) => <MemoryRouter><LocaleFrame lang={ctx.args.lang === 'pt' || ctx.parameters.locale === 'pt' ? 'pt' : 'en'}><Story /></LocaleFrame></MemoryRouter>],
}
export default preview
