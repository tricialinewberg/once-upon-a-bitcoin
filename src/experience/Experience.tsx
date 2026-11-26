import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { pick, type Copy, type Language } from '../content'
import { useSpeech } from '../speech'
import { scenes } from './story'
import { DiscoveryDialog } from './DiscoveryDialog'
import { discoveries, discoveryAt, marketEnd, type DiscoveryId } from './discoveries'
import type { mountMarket } from './market'
import type { Projection } from './world-interaction'
import './experience.css'

type Director = ReturnType<typeof mountMarket>
type Visual = 'loading' | 'ready' | 'fallback'
const reducedQuery = '(prefers-reduced-motion: reduce)'
type Beat = {at:number;scene:number;line:number;caption:Copy}
const marketBeats:Beat[] = [
  {at:0,scene:0,line:0,caption:['Era uma vez…','Once upon a time…']},
  {at:.26,scene:0,line:1,caption:['Duas bancas. Uma pergunta.','Two stalls. One question.']},
  {at:.49,scene:1,line:0,caption:['Você tem pão. A outra banca tem tecido.','You have bread. The other stall has cloth.']},
  {at:.68,scene:1,line:1,caption:['E se a outra pessoa quiser algo diferente?','What if the other person wants something else?']},
  {at:.86,scene:1,line:2,caption:['Algo aceito por mais pessoas pode facilitar a troca.','Something more people accept can make exchange easier.']},
]
const beats:Beat[] = [
  ...marketBeats.map(beat=>({...beat,at:beat.at*marketEnd})),
  {at:.80,scene:2,line:0,caption:['O Pix transfere reais. Bitcoin tem unidade e rede próprias.','Pix transfers reais. Bitcoin has its own unit and network.']},
  {at:.858,scene:2,line:1,caption:['Valor, taxas e acesso também importam.','Price, fees and access also matter.']},
  {at:.904,scene:3,line:0,caption:['Uma proposta em 2008. Um registro público em 2009.','A proposal in 2008. A public record in 2009.']},
  {at:.94,scene:3,line:1,caption:['O fechamento de uma empresa não encerra a rede.','A company can close while the network continues.']},
  {at:.955,scene:4,line:0,caption:['Nós conferem as regras. Mineradores propõem blocos.','Nodes check rules. Miners propose blocks.']},
  {at:.973,scene:4,line:1,caption:['A carteira gerencia chaves. A rede guarda o registro.','The wallet manages keys. The network holds the record.']},
  {at:.99,scene:4,line:2,caption:['Backup completo e carteira compatível ajudam a recuperar acesso.','A complete backup and compatible wallet can restore access.']},
]
const getBeat=(progress:number)=>beats.reduce((active,candidate)=>progress>=candidate.at?candidate:active,beats[0])

export default function Experience({lang,onLanguage}: {lang:Language;onLanguage:(lang:Language)=>void}) {
  const root = useRef<HTMLElement>(null)
  const host = useRef<HTMLDivElement>(null)
  const director = useRef<Director>(null)
  const position = useRef(0)
  const heading = useRef<HTMLHeadingElement>(null)
  const progressBar = useRef<HTMLProgressElement>(null)
  const marker = useRef<HTMLButtonElement>(null)
  const projection = useRef<Projection>(null)
  const saved = useRef<{position:number;scroll:number;height:number;viewport:number;invoker:HTMLElement|null}|null>(null)
  const [visual,setVisual] = useState<Visual>('loading')
  const [cue,setCue] = useState({beat:beats[0],discovery:null as DiscoveryId|null,end:false})
  const cueRef=useRef(cue)
  const [selected,setSelected]=useState<DiscoveryId|null>(null)
  const [captions,setCaptions] = useState(true)
  const [reduced,setReduced] = useState(() => matchMedia(reducedQuery).matches)
  const speech = useSpeech(lang)
  const t = (copy:Copy) => pick(lang,copy)
  const {beat}=cue
  const stop = useRef(speech.stop)
  stop.current = speech.stop
  const playback = speech.status==='playing' || speech.status==='paused'
  const voiceActive = playback || speech.status==='complete'
  const ready = !reduced && visual==='ready'
  const activate=useRef(openDiscovery)
  activate.current=openDiscovery

  function paintMarker(next:Projection) {
    projection.current=next
    const button=marker.current
    if(!button)return
    if(next&&button.dataset.discovery===next.id){
      button.style.setProperty('--marker-x',next.x+'px')
      button.style.setProperty('--marker-y',next.y+'px')
      button.dataset.projected=''
    }else delete button.dataset.projected
  }

  useLayoutEffect(()=>paintMarker(projection.current),[cue.discovery,ready])

  useEffect(() => {heading.current?.focus({preventScroll:true})},[])
  useEffect(() => {
    const media=matchMedia(reducedQuery)
    const update=()=>setReduced(media.matches)
    media.addEventListener('change',update)
    return ()=>media.removeEventListener('change',update)
  },[])
  useEffect(() => {
    const element = root.current!
    let frame=0
    const update=()=>{
      frame=0
      if(saved.current)return
      const bounds=element.getBoundingClientRect()
      const length=Math.max(1,element.offsetHeight-(host.current?.clientHeight ?? innerHeight))
      const next=Math.max(0,Math.min(1,-bounds.top/length))
      const nextBeat=getBeat(next)
      const discovery=discoveryAt(next)
      const end=next>=.99
      if(nextBeat!==cueRef.current.beat)stop.current()
      if(nextBeat!==cueRef.current.beat||discovery!==cueRef.current.discovery||end!==cueRef.current.end){
        cueRef.current={beat:nextBeat,discovery,end}
        setCue(cueRef.current)
      }
      if(Math.abs(next-position.current)>.0001){
        position.current=next
        director.current?.update(next)
      }
      if(progressBar.current)progressBar.current.value=Math.round(next*100)
    }
    const request=()=>{if(!frame)frame=requestAnimationFrame(update)}
    const resize=new ResizeObserver(request)
    resize.observe(element)
    window.addEventListener('scroll',request,{passive:true})
    window.addEventListener('resize',request)
    request()
    return ()=>{
      resize.disconnect();window.removeEventListener('scroll',request);window.removeEventListener('resize',request)
      cancelAnimationFrame(frame)
    }
  },[])
  useEffect(() => {
    if(reduced || !host.current)return
    const element=host.current
    let mounted=true
    setVisual('loading')
    const init=requestAnimationFrame(()=>{
      void import('./market').then(({mountMarket})=>{
        if(!mounted)return
        const started=performance.now()
        director.current=mountMarket(element,position.current,()=>{
          if(!mounted)return
          director.current?.dispose()
          director.current=null
          setVisual('fallback')
        },()=>{
          if(!mounted)return
          performance.measure('experience-first-draw',{start:started,end:performance.now()})
          setVisual('ready')
        },id=>activate.current(id,marker.current),paintMarker)
      }).catch(()=>{if(mounted)setVisual('fallback')})
    })
    return ()=>{
      mounted=false
      cancelAnimationFrame(init)
      director.current?.dispose()
      director.current=null
    }
  },[reduced])

  const title=t(['Além das Páginas','Beyond the Pages'])
  const currentLine=t(scenes[beat.scene].narration[beat.line])
  const prologue=beat===beats[0]
  function openDiscovery(id:DiscoveryId,invoker:HTMLElement|null){
    if(saved.current||cueRef.current.discovery!==id)return
    saved.current={position:position.current,scroll:window.scrollY,height:root.current?.offsetHeight??0,viewport:host.current?.clientHeight??innerHeight,invoker}
    speech.stop()
    director.current?.inspect(id)
    setSelected(id)
  }
  function dismissDiscovery(){
    const previous=saved.current
    if(!previous)return
    const height=root.current?.offsetHeight??previous.height
    const viewport=host.current?.clientHeight??innerHeight
    const y=height===previous.height&&viewport===previous.viewport?previous.scroll:(height-viewport)*previous.position
    position.current=previous.position
    window.scrollTo({top:y,behavior:'instant'})
    director.current?.restore()
    saved.current=null
    setSelected(null)
    requestAnimationFrame(()=>{
      const anchor=previous.invoker?.isConnected?previous.invoker:marker.current
      anchor?.focus({preventScroll:true})
    })
  }
  function narration() {
    if(speech.status==='playing')speech.pause()
    else if(speech.status==='paused')speech.resume()
    else speech.play([currentLine])
  }
  function restart() {
    speech.stop()
    window.scrollTo({top:0,behavior:'instant'})
  }

  return <main id="main" ref={root} className="experience" tabIndex={-1}>
    <div className="experience-viewport" data-visual={reduced?'still':visual}>
      <div ref={host} className="experience-canvas" aria-hidden="true" />
      {!ready&&<div className="experience-poster" aria-hidden="true">
        <img src={prologue?'/hero-closed.webp':'/experience-market.webp'} alt="" width="1344" height="646" />
      </div>}
      <div className="experience-top">
        <span className="experience-brand">once upon a <strong>bitcoin.</strong></span>
        <div className="experience-top-actions">
          <button type="button" className="experience-control" onClick={()=>onLanguage(lang==='pt'?'en':'pt')}
            aria-label={t(['EN — Mudar para inglês','PT — Switch to Brazilian Portuguese'])}>{lang==='pt'?'EN':'PT'}</button>
          <Link className="experience-control" to="/chapter/1">{t(['Sair','Exit'])}<span aria-hidden="true"> ↗</span></Link>
        </div>
      </div>
      <div className={prologue?'experience-title':'sr-only'}>
        <h1 ref={heading} tabIndex={-1}>{title}</h1>
      </div>
      {cue.discovery&&<button ref={marker} type="button" className="experience-discovery" data-discovery={cue.discovery}
        aria-haspopup="dialog" aria-expanded={selected===cue.discovery}
        onClick={event=>openDiscovery(cue.discovery!,event.currentTarget)}>
        <span aria-hidden="true">◈</span>{t(discoveries[cue.discovery].label)}
      </button>}
      <div className="experience-bottom">
        {captions&&<p className="experience-caption" aria-label={t(['Legenda','Caption'])}>{voiceActive?currentLine:t(beat.caption)}</p>}
        <p className="experience-status" role="status">{speech.status==='unavailable'?t(['Voz local indisponível. A transcrição está disponível.','Local voice unavailable. The transcript is available.']):
          speech.status==='error'?t(['Não foi possível reproduzir a narração.','Narration could not play.']):
          reduced||visual==='fallback'?t(['Versão ilustrada','Illustrated version']):
          visual==='loading'?t(['Preparando a cena…','Preparing the scene…']):''}</p>
        <div className="experience-dock">
          <div className="experience-actions">
            <button type="button" className="experience-control" onClick={narration}
              aria-label={speech.status==='playing'?t(['Pausar narração','Pause narration']):speech.status==='paused'?t(['Continuar narração','Resume narration']):t(['Reproduzir narração','Play narration'])}>
              <ExperienceIcon kind={speech.status==='playing'?'pause':'play'} />
              <span>{speech.status==='playing'?t(['Pausar','Pause']):speech.status==='paused'?t(['Continuar','Resume']):t(['Narrar','Narrate'])}</span>
            </button>
            {playback&&<button type="button" className="experience-control" onClick={speech.stop} aria-label={t(['Parar narração','Stop narration'])}><ExperienceIcon kind="stop" /></button>}
            <button type="button" className="experience-control" aria-pressed={captions} onClick={()=>setCaptions(!captions)} aria-label={t(['Legendas','Captions'])}><ExperienceIcon kind="captions" /></button>
            <button type="button" className="experience-control" onClick={restart} aria-label={t(['Voltar ao início','Back to beginning'])}><ExperienceIcon kind="restart" /></button>
          </div>
          <details className="experience-transcript">
            <summary className="experience-control">{t(['Transcrição','Transcript'])}</summary>
            <div className="experience-transcript-copy">
              <p>{t(['Uma história educativa sobre trocas, sem transações reais.','An educational story about exchange, with no real transactions.'])}</p>
              {scenes.map(scene=><section key={scene.title[0]}><h2>{t(scene.title)}</h2><p>{t(scene.description)}</p>{scene.narration.map(line=><p key={line[0]}>{t(line)}</p>)}</section>)}
            </div>
          </details>
        </div>
        <progress ref={progressBar} max={100} defaultValue={0} aria-label={t(['Progresso da experiência','Experience progress'])} />
        <span className="experience-scroll-hint">{cue.end?t(['Fim da passagem','End of passage']):t(['Role para explorar','Scroll to explore'])}<span aria-hidden="true"> ↓</span></span>
      </div>
    </div>
    {selected&&<DiscoveryDialog id={selected} lang={lang} onDismiss={dismissDiscovery}/>}
  </main>
}

function ExperienceIcon({kind}:{kind:'play'|'pause'|'captions'|'restart'|'stop'}) {
  return <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {kind==='play'?<path d="M8 5l12 7-12 7z" fill="currentColor"/>:kind==='pause'?<path d="M9 5v14m6-14v14" />:
      kind==='stop'?<rect x="6" y="6" width="12" height="12" rx="1"/>:
      kind==='restart'?<path d="M4 11a8 8 0 1 1 2.7 7M4 5v6h6"/>:
      <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 11h4m2 0h4M7 14h6m2 0h2"/></>}
  </svg>
}
