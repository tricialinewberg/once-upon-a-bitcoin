import { useEffect, useRef, type ReactNode } from 'react'
import { chapters, pick, locale, type Language } from '../src/content'
import { ChapterAudio } from '../src/ChapterAudio'
import { ChapterOne } from '../src/ChapterOne'
import { ChapterTwo } from '../src/ChapterTwo'
import { ChapterThree, ChapterFour } from '../src/CustodyChapters'
import { ChapterFive } from '../src/ChapterFive'
import { ChapterSix, ChapterSeven } from '../src/FinalChapters'

export function Locale({lang,children}: {lang:Language;children:ReactNode}) {
  useEffect(() => { const previous=document.documentElement.lang;document.documentElement.lang=locale(lang);return ()=>{document.documentElement.lang=previous} },[lang])
  return <div lang={locale(lang)}>{children}</div>
}
export function ChapterContext({lang,index,children}: {lang:Language;index:number;children:ReactNode}) {
  return <Locale lang={lang}><main><section className={'chapter chapter-'+index}><div className="wrap">{children}</div></section></main></Locale>
}
export function AudioFixture({lang}: {lang:Language}) {
  const chapter=useRef<HTMLElement>(null)
  return <Locale lang={lang}><main><section className="chapter chapter-1" ref={chapter}><div className="wrap">
    <header className="chapter-head"><h1>{pick(lang,chapters[0].title)}</h1><p className="intro">{pick(lang,chapters[0].description)}</p><ChapterAudio lang={lang} chapter={chapter}/></header>
    <h2>{pick(lang,['Como o Bitcoin surgiu?','How did Bitcoin begin?'])}</h2><p>{pick(lang,['O documento original foi publicado em 2008.','The original paper was published in 2008.'])}</p>
  </div></section></main></Locale>
}
const components=[ChapterOne,ChapterTwo,ChapterThree,ChapterFour,ChapterFive,ChapterSix,ChapterSeven]
export function ChapterExcerpt({lang,index}: {lang:Language;index:number}) {
  const chapter=useRef<HTMLElement>(null), Body=components[index-1], copy=chapters[index-1]
  return <Locale lang={lang}><main><section className={'chapter chapter-'+index} ref={chapter}><div className="wrap">
    <header className="chapter-head"><h1>{pick(lang,copy.title)}</h1><p className="intro">{pick(lang,copy.description)}</p><ChapterAudio key={lang} lang={lang} chapter={chapter}/></header>
    <Body lang={lang}/>
  </div></section></main></Locale>
}
