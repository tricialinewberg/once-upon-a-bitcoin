import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { pick, type Copy, type Language } from '../content'
import { useSpeech } from '../speech'
import { scenes } from './story'
import type { mountMarket } from './market'
import './experience.css'

type Renderer = ReturnType<typeof mountMarket>

export default function Experience({lang}: {lang:Language}) {
  const heading = useRef<HTMLHeadingElement>(null)
  const host = useRef<HTMLDivElement>(null)
  const renderer = useRef<Renderer>(null)
  const [scene,setScene] = useState(0)
  const [visual,setVisual] = useState<'still'|'loading'|'ready'|'fallback'>('still')
  const [requested,setRequested] = useState(false)
  const [reduced,setReduced] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [enabled,setEnabled] = useState(false)
  const [captions,setCaptions] = useState(true)
  const [volume,setVolume] = useState(.85)
  const [opening,setOpening] = useState(0)
  const [skipOpening,setSkipOpening] = useState(false)
  const speech = useSpeech(lang)
  const t = (copy:Copy) => pick(lang,copy)
  const active = scenes[scene]
  const lines = active.narration.map(t)
  const speaking = speech.status === 'playing' || speech.status === 'paused'
  const presentation = useRef({scene,opening,skipOpening,paused:false,cue:0})
  presentation.current = {scene,opening,skipOpening,paused:speech.status==='paused',cue:speaking?speech.index:0}

  useEffect(() => {heading.current?.focus({preventScroll:true})},[])
  useEffect(() => {
    const media=matchMedia('(prefers-reduced-motion: reduce)')
    const update=()=>setReduced(media.matches)
    media.addEventListener('change',update)
    return ()=>media.removeEventListener('change',update)
  },[])
  useEffect(() => {
    if(!requested || reduced || !host.current)return
    setVisual('loading')
    const element=host.current
    let active=true
    let started=0
    const observer=new IntersectionObserver(([entry])=>{
      if(!entry.isIntersecting)return
      observer.disconnect()
      started=performance.now()
      void import('./market').then(({mountMarket})=>{
        if(!active)return
        renderer.current=mountMarket(element,presentation.current,()=>{
          if(!active)return
          renderer.current?.dispose()
          renderer.current=null
          setVisual('fallback')
        },()=>{
          if(!active)return
          setVisual('ready')
          performance.measure('experience-market-init',{start:started,end:performance.now()})
        })
      }).catch(()=>{if(active)setVisual('fallback')})
    })
    observer.observe(element)
    return ()=>{active=false;observer.disconnect();renderer.current?.dispose();renderer.current=null}
  },[requested,reduced])

  useEffect(()=>{renderer.current?.update(presentation.current)},[scene,opening,speech.status,speech.index,skipOpening])
  function openScene(index:number,skip=false) {
    speech.stop()
    setScene(index)
    setSkipOpening(skip)
    setOpening(n=>n+1)
    if(index===1 && !requested && !reduced) {setVisual('loading');setRequested(true)}
  }
  function play() {speech.play(lines,0,1,volume)}
  return <article className="experience">
    <header className="experience-head wrap">
      <div className="experience-top"><p className="eyebrow">{t(['Experiência 3D','3D Experience'])}</p>
        <Link className="text-link" to="/chapter/1">{t(['Voltar aos capítulos','Back to chapters'])}</Link></div>
      <h1 ref={heading} tabIndex={-1}>{t(['Além das Páginas','Beyond the Pages'])}</h1>
      <p>{t(['Um livro, um mercado e uma pergunta sobre como trocamos valor.','A book, a market, and a question about how we exchange value.'])}</p>
    </header>
    <div className="experience-spread wrap">
      <div className="experience-stage" data-visual={reduced?'still':visual}>
        <div ref={host} className="experience-canvas" aria-hidden="true" />
        {(reduced || visual!=='ready') && <img src={scene===0 || (!skipOpening && visual==='loading' && !reduced)?'/hero-closed.webp':'/experience-market.webp'}
          width="1344" height="646" alt="" />}
        {(visual==='loading' && !reduced) && <p className="experience-stage-note" role="status">{t(['Preparando a cena 3D…','Preparing the 3D scene…'])}</p>}
        {(visual==='fallback' || reduced) && <p className="experience-stage-note" role="status">{t(['Versão ilustrada','Illustrated version'])}</p>}
      </div>
      <section className="experience-story" aria-labelledby="experience-scene-title">
        <p className="eyebrow">{t(active.section)}</p>
        <h2 id="experience-scene-title">{t(active.title)}</h2>
        <p>{t(active.description)}</p>
        <div className="experience-scene-nav">
          {scene===0 ? <button type="button" className="experience-primary" onClick={()=>openScene(1)}>{t(['Abrir o livro','Open the book'])}</button> :
            <button type="button" className="experience-primary" onClick={()=>openScene(1)}>{t(['Reiniciar cena','Restart scene'])}</button>}
          <button type="button" className="experience-link" onClick={()=>openScene(scene===0?1:0,true)}>{scene===0?t(['Ir à cena 01','Skip to scene 01']):t(['Voltar ao prólogo','Back to prologue'])}</button>
        </div>
      </section>
    </div>
    <div className="experience-reading wrap">
      <section aria-labelledby="narration-title">
        <h2 id="narration-title">{t(['Narração','Narration'])}</h2>
        <p>{t(['Opcional · voz local de demonstração','Optional · local demonstration voice'])}</p>
        <div className="controls">
          <button type="button" aria-pressed={enabled} onClick={()=>{if(enabled)speech.stop();setEnabled(!enabled)}}>{enabled?t(['Desativar narração','Disable narration']):t(['Ativar narração','Enable narration'])}</button>
          {enabled && <>
            <button type="button" onClick={speech.status==='playing'?speech.pause:speech.status==='paused'?()=>speech.resume(1,volume):play}>
              {speech.status==='playing'?t(['Pausar','Pause']):speech.status==='paused'?t(['Continuar','Resume']):t(['Reproduzir','Play'])}</button>
            <button type="button" disabled={!speaking} onClick={speech.stop}>{t(['Parar','Stop'])}</button>
          </>}
          <button type="button" aria-pressed={captions} onClick={()=>setCaptions(!captions)}>{t(['Legendas','Captions'])}</button>
        </div>
        {enabled && <label className="experience-volume">{t(['Volume da narração','Narration volume'])}<input type="range" min="0" max="1" step=".05" value={volume}
          onChange={event=>{const v=Number(event.target.value);setVolume(v);if(speech.status==='playing')speech.play(lines,speech.index,1,v)}} /></label>}
        {captions && <p className="experience-caption" aria-label={t(['Legenda atual','Current caption'])}>{lines[speaking?speech.index:0]}</p>}
        <p role="status" className="experience-status">{speech.status==='unavailable' ? t(['Voz local indisponível neste idioma. Leia a transcrição abaixo.','A local voice is unavailable in this language. Read the transcript below.']) :
          speech.status==='error' ? t(['A narração falhou. A transcrição continua disponível.','Narration failed. The transcript remains available.']) : ''}</p>
      </section>
      <section aria-labelledby="transcript-title">
        <h2 id="transcript-title">{t(['Transcrição','Transcript'])}</h2>
        {scenes.map(chapter=><details className="editorial-disclosure" key={chapter.section[0]} open={chapter===active?true:undefined}>
          <summary>{t(chapter.section)}<span className="disclosure-chevron" aria-hidden="true" /></summary>
          {chapter.narration.map(line=><p key={line[0]}>{t(line)}</p>)}
        </details>)}
        <Link className="text-link" to="/chapter/1">{t(['Sair da experiência e ler o Capítulo I','Exit the experience and read Chapter I'])}</Link>
      </section>
    </div>
  </article>
}
