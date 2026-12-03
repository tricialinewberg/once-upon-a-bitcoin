import { useEffect, useLayoutEffect, useMemo, useRef, useState, type MouseEvent } from 'react'
import { Link } from 'react-router-dom'
import { educationNotice, locale, pick, type Copy, type Language } from '../content'
import { useSpeech } from '../speech'
import { useExperienceSound } from './use-experience-sound'
import { resetImmersiveActivities } from '../activity-state'
import { earlyEconomySource, history, historyPosition, historyStart, historyStep, invitation, opening, practiceStart } from './history-story'
import { practical, practicalPosition, practicalStep } from './practice-story'
import { walletPosition, walletStep, walletStory } from './wallet-story'
import { transactionPosition, transactionStep, transactionStory } from './transaction-story'
import { securityPosition, securityStep, securityStory } from './security-story'
import { creditsAt, finaleEnd as journeyEnd, finaleLines, finaleSpan, finaleStart, finaleTitle, mottoFadeAt } from './finale-story'
import { DiscoveryDialog } from './DiscoveryDialog'
import { discoveries, discoveryAt, type DiscoveryId } from './discoveries'
import { captionDuration, segmentCaption } from './captions'
import type { mountMarket } from './market'
import type { Projection } from './world-interaction'
import './experience.css'

type Director = ReturnType<typeof mountMarket>
type Visual = 'loading' | 'ready' | 'fallback'
const reducedQuery = '(prefers-reduced-motion: reduce)'
type Beat = {at:number;line:Copy;event?:typeof history[number];title?:Copy;finale?:number}
const beats:Beat[] = [
  ...opening.map((line,index)=>({at:index*historyStart/opening.length,line})),
  ...history.flatMap((event,index)=>event.narration.map((line,part)=>({
    at:historyPosition(index)+part*historyStep/event.narration.length,line,event,
  }))),
  ...invitation.map((line,index)=>({at:practiceStart+index*(1-practiceStart)/invitation.length,line})),
  ...practical.flatMap((section,index)=>section.lines.map((line,part)=>({
    at:practicalPosition(index)+part*practicalStep/section.lines.length,line,title:section.title,
  }))),
  ...walletStory.flatMap((section,index)=>section.lines.map((line,part)=>({
    at:walletPosition(index)+part*walletStep/section.lines.length,line,title:section.title,
  }))),
  ...transactionStory.flatMap((section,index)=>section.lines.map((line,part)=>({
    at:transactionPosition(index)+part*transactionStep/section.lines.length,line,title:section.title,
  }))),
  ...securityStory.flatMap((section,index)=>section.lines.map((line,part)=>({
    at:securityPosition(index)+part*securityStep/section.lines.length,line,title:section.title,
  }))),
  ...finaleLines.map((line,index)=>({at:finaleStart+index*finaleSpan/finaleLines.length,line,finale:index})),
]
const getBeat=(progress:number)=>beats.reduce((active,candidate)=>progress>=candidate.at?candidate:active,beats[0])
const transcriptIds = new Map(beats.map((beat, index) => [beat.line, `transcript-beat-${index}`]))

export default function Experience({lang,onLanguage}: {lang:Language;onLanguage:(lang:Language)=>void}) {
  const root = useRef<HTMLElement>(null)
  const host = useRef<HTMLDivElement>(null)
  const director = useRef<Director>(null)
  const position = useRef(0)
  const heading = useRef<HTMLHeadingElement>(null)
  const progressBar = useRef<HTMLProgressElement>(null)
  const marker = useRef<HTMLButtonElement>(null)
  const bottom = useRef<HTMLDivElement>(null)
  const transcript = useRef<HTMLDivElement>(null)
  const transcriptTrigger = useRef<HTMLButtonElement>(null)
  const captionTools = useRef<HTMLDetailsElement>(null)
  const projection = useRef<Projection>(null)
  const saved = useRef<{position:number;scroll:number;height:number;viewport:number;invoker:HTMLElement|null}|null>(null)
  const [visual,setVisual] = useState<Visual>('loading')
  const [cue,setCue] = useState({beat:beats[0],discovery:null as DiscoveryId|null,end:false})
  const cueRef=useRef(cue)
  const [selected,setSelected]=useState<DiscoveryId|null>(null)
  const [captions,setCaptions] = useState(true)
  const [transcriptOpen,setTranscriptOpen] = useState(false)
  const [held,setHeld] = useState(false)
  const [cursor,setCursor] = useState({beat:beats[0],lang,index:0})
  const language = useRef(lang)
  language.current = lang
  const [reduced,setReduced] = useState(() => matchMedia(reducedQuery).matches)
  const speech = useSpeech(lang,true)
  const {sound,status:soundStatus,toggle:toggleSound,stop:stopSound}=useExperienceSound(()=>position.current*journeyEnd,speech.status==='playing')
  const t = (copy:Copy) => pick(lang,copy)
  const {beat}=cue
  const stop = useRef(speech.stop)
  stop.current = speech.stop
  const playback = speech.status==='playing' || speech.status==='paused'
  const units = useMemo(() => segmentCaption(pick(lang,beat.line)),[lang,beat])
  const index = playback || speech.status==='complete'
    ? speech.index : cursor.beat===beat && cursor.lang===lang ? cursor.index : 0
  const currentLine = units[index] ?? units[0]
  const transcriptId = transcriptIds.get(beat.line)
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
  useLayoutEffect(()=>{
    const element=bottom.current
    const viewport=element?.parentElement
    if(!element || !viewport)return
    const resize=new ResizeObserver(()=>{
      viewport.style.setProperty('--hud-height',`${viewport.getBoundingClientRect().bottom-element.getBoundingClientRect().top+8}px`)
    })
    resize.observe(element)
    return ()=>resize.disconnect()
  },[])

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
    let mottoOpacity=1
    const update=()=>{
      frame=0
      if(saved.current)return
      const bounds=element.getBoundingClientRect()
      const length=Math.max(1,element.offsetHeight-(host.current?.clientHeight ?? innerHeight))
      const next=Math.max(0,Math.min(1,-bounds.top/length))
      const nextBeat=getBeat(next*journeyEnd)
      const discovery=discoveryAt(next*journeyEnd)
      const end=next*journeyEnd>=creditsAt
      const opacity=Math.max(0,Math.min(1,(creditsAt-next*journeyEnd)/(creditsAt-mottoFadeAt)))
      if(opacity!==mottoOpacity){
        mottoOpacity=opacity
        element.style.setProperty('--motto-opacity',String(opacity))
      }
      if(nextBeat!==cueRef.current.beat){
        stop.current()
        setCursor({beat:nextBeat,lang:language.current,index:0})
      }
      if(nextBeat!==cueRef.current.beat||discovery!==cueRef.current.discovery||end!==cueRef.current.end){
        cueRef.current={beat:nextBeat,discovery,end}
        setCue(cueRef.current)
      }
      if(Math.abs(next-position.current)>.0001){
        position.current=next
        director.current?.update(next*journeyEnd)
        sound.current?.move(next*journeyEnd)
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
  useEffect(()=>{
    if(!captions || held || playback || speech.status==='complete' || selected || transcriptOpen || index>=units.length-1)return
    const timer=window.setTimeout(()=>setCursor({beat,lang,index:index+1}),captionDuration(currentLine))
    return ()=>window.clearTimeout(timer)
  },[beat,lang,index,currentLine,units.length,captions,held,playback,speech.status,selected,transcriptOpen])
  useEffect(() => {
    if(reduced || !host.current)return
    const element=host.current
    let mounted=true
    setVisual('loading')
    void import('./market').then(({mountMarket})=>{
        if(!mounted)return
        const started=performance.now()
        director.current=mountMarket(element,position.current*journeyEnd,()=>{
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
    return ()=>{
      mounted=false
      director.current?.dispose()
      director.current=null
    }
  },[reduced])

  const title=t(['Além das Páginas','Beyond the Pages'])
  const prologue=beat.at<historyStart
  const emphasis = beat.event ? String(beat.event.year)
    : beat.line[0].includes('limite aproximado de 21 milhões') ? t(['21 milhões','21 million'])
    : beat.finale===3 || (beat.finale===12 && !cue.end) ? t(beat.line) : null
  const showEmphasis = !!emphasis && (ready || !beat.event)

  function changeCaption(next: number) {
    speech.stop()
    setHeld(true)
    setCursor({beat,lang,index:Math.max(0,Math.min(units.length-1,next))})
  }
  function showTranscriptPosition() {
    const panel=transcript.current
    const paragraph=transcriptId && document.getElementById(transcriptId)
    if(panel && paragraph && panel.contains(paragraph)){
      const headerHeight=panel.querySelector('header')?.offsetHeight ?? 0
      panel.scrollTop+=paragraph.getBoundingClientRect().top-panel.getBoundingClientRect().top-headerHeight-12
      paragraph.focus({preventScroll:true})
    }
  }
  const locateTranscript = useRef(showTranscriptPosition)
  locateTranscript.current=showTranscriptPosition
  function toggleTranscript() {
    if(transcriptOpen){
      setTranscriptOpen(false)
      transcriptTrigger.current?.focus({preventScroll:true})
    }else{
      setCursor({beat,lang,index})
      speech.stop()
      if(captionTools.current)captionTools.current.open=false
      setTranscriptOpen(true)
    }
  }
  useLayoutEffect(()=>{
    if(transcriptOpen)locateTranscript.current()
  },[transcriptOpen])
  const paragraph = (line:Copy) => {
    const id=transcriptIds.get(line)
    return <p key={id} id={id} tabIndex={-1} aria-current={line===beat.line?'true':undefined}>{t(line)}</p>
  }
  function openDiscovery(id:DiscoveryId,invoker:HTMLElement|null){
    if(saved.current||cueRef.current.discovery!==id)return
    saved.current={position:position.current,scroll:window.scrollY,height:root.current?.offsetHeight??0,viewport:host.current?.clientHeight??innerHeight,invoker}
    setCursor({beat,lang,index})
    speech.stop()
    setTranscriptOpen(false)
    if(captionTools.current)captionTools.current.open=false
    director.current?.inspect(id)
    sound.current?.discovery()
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
    else speech.play(units,speech.status==='complete'?0:index,.88)
  }
  function leaveExperience(event: MouseEvent<HTMLAnchorElement>) {
    if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return
    speech.stop()
    stopSound()
  }
  function restart() {
    speech.stop()
    resetImmersiveActivities()
    saved.current=null
    setSelected(null)
    setHeld(false)
    setTranscriptOpen(false)
    setCursor({beat:beats[0],lang,index:0})
    position.current=0
    sound.current?.move(0,true)
    cueRef.current={beat:beats[0],discovery:null,end:false}
    setCue(cueRef.current)
    if(progressBar.current)progressBar.current.value=0
    root.current?.querySelectorAll<HTMLDetailsElement>('details[open]').forEach(details=>{details.open=false})
    director.current?.restart()
    window.scrollTo({top:0,behavior:'instant'})
    requestAnimationFrame(()=>heading.current?.focus({preventScroll:true}))
  }

  function switchLanguage() {
    const next = lang==='pt'?'en':'pt'
    speech.stop()
    setCursor({beat,lang:next,index:0})
    onLanguage(next)
  }

  return <main id="main" ref={root} className="experience" lang={locale(lang)} translate="no" style={{minHeight:`${100+1030*journeyEnd}svh`}} tabIndex={-1}>
    <div className="experience-viewport" data-visual={reduced?'still':visual} data-finale={cue.end?'credits':beat.finale!==undefined?'return':undefined}>
      <div ref={host} className="experience-canvas" aria-hidden="true" />
      {!ready&&<div className="experience-poster" aria-hidden="true">
        {prologue?<img src="/hero-closed.webp" fetchPriority="high" alt="" width="1344" height="646" />:beat.event&&
          <div className="experience-reading-title"><span>{beat.event.year}</span><strong>{t(beat.event.title)}</strong></div>}
        {beat.title&&<div className="experience-reading-title"><strong>{t(beat.title)}</strong></div>}
        {beat.finale!==undefined&&<div className="experience-finale-still">
          {beat.finale>=10?<img className="experience-finale-still-key" src="/finale-book.jpg" alt="" width="755" height="530"/>:
            <img src={beat.finale<7?'/hero-opening.webp':'/hero-closed.webp'} alt="" width="1344" height="646"/>}
        </div>}
      </div>}
      <div className="experience-top">
        <span className="experience-brand">once upon a <strong>bitcoin.</strong></span>
        <div className="experience-top-actions">
          <button type="button" className="experience-control" onClick={switchLanguage}
            aria-label={t(['EN — Mudar para inglês','PT — Switch to Brazilian Portuguese'])}>{lang==='pt'?'EN':'PT'}</button>
          <Link className="experience-control" to="/chapter/1" onClick={leaveExperience}>{t(['Sair','Exit'])}<span aria-hidden="true"> ↗</span></Link>
        </div>
      </div>
      <div className={beat===beats[0]?'experience-title':'sr-only'}>
        <h1 ref={heading} tabIndex={-1}>{title}</h1>
      </div>
      {showEmphasis&&<p className="experience-emphasis" data-motto={beat.finale===12||undefined} aria-hidden="true">{emphasis}</p>}
      {cue.discovery&&<button ref={marker} type="button" className="experience-discovery" data-discovery={cue.discovery}
        aria-haspopup="dialog" aria-expanded={selected===cue.discovery}
        onClick={event=>openDiscovery(cue.discovery!,event.currentTarget)}>
        <span aria-hidden="true">◈</span>{t(discoveries[cue.discovery].label)}
      </button>}
      {cue.end&&<section className="experience-finale" aria-labelledby="experience-finale-heading">
        <div className="experience-closing-message">
          <h2 id="experience-finale-heading">{t(['A sua história está apenas começando.','Your story is just beginning.'])}</h2>
          <p>{t(['Continue descobrindo o universo do Bitcoin.','Keep exploring the world of Bitcoin.'])}</p>
        </div>
        <div className="experience-creator">
          <p>{t(['Idealizado, projetado e desenvolvido por','Conceived, designed and developed by'])}</p>
          <strong>Trícia Linewberg</strong>
          <p>Product Designer · UX/UI Designer</p>
          <a href="https://tricia-linewberg-portfolio.vercel.app/" target="_blank" rel="noreferrer">{t(['Conheça meu trabalho','Explore my work'])}</a>
        </div>
        <div className="experience-finale-actions">
          <Link className="experience-finale-primary" to="/#chapter-journey" onClick={leaveExperience}>{t(['Explorar os capítulos','Explore the chapters'])}</Link>
          <button type="button" onClick={restart}>{t(['Reviver a experiência','Experience it again'])}</button>
        </div>
        <details className="experience-finale-notice">
          <summary>{t(['Sobre esta experiência','About this experience'])}</summary>
          <div><p>{t(['Projeto independente de educação sobre Bitcoin e autocustódia.','An independent educational project about Bitcoin and self-custody.'])}</p><p>{t(educationNotice)}</p></div>
        </details>
      </section>}
      <div className="experience-bottom" ref={bottom}>
        {captions&&<p key={lang} className="experience-caption" data-part={index}
          data-emphasized={showEmphasis && emphasis===currentLine || undefined}>{currentLine}</p>}
        <p className="experience-status" role="status">{speech.status==='unavailable'?t([
          'Voz local em português do Brasil indisponível. Use as legendas ou abra a transcrição.',
          'No local English voice is available. Turn on captions or open the transcript.',
        ]):
          speech.status==='error'?t(['Não foi possível reproduzir a narração.','Narration could not play.']):
          soundStatus==='unavailable'?t(['Som ambiente indisponível.','Ambient sound unavailable.']):
          reduced||visual==='fallback'?t(['Versão de leitura','Reading mode']):
          visual==='loading'?t(['Preparando a cena…','Preparing the scene…']):''}</p>
        <div className="experience-dock">
          <div className="experience-actions">
            <button type="button" className="experience-control" onClick={narration}
              aria-label={speech.status==='playing'?t(['Pausar narração','Pause narration']):speech.status==='paused'?t(['Continuar narração','Resume narration']):t(['Reproduzir narração','Play narration'])}>
              <ExperienceIcon kind={speech.status==='playing'?'pause':'play'} />
              <span>{speech.status==='playing'?t(['Pausar','Pause']):speech.status==='paused'?t(['Continuar','Resume']):t(['Narrar','Narrate'])}</span>
            </button>
            <button type="button" className="experience-control" onClick={toggleSound}
              aria-label={t(['Som ambiente','Ambient sound'])} title={t(['Som ambiente','Ambient sound'])}
              aria-pressed={soundStatus==='on'||soundStatus==='starting'}>
              <ExperienceIcon kind={soundStatus==='on'||soundStatus==='starting'?'sound':'muted'} />
            </button>
            <details className="experience-caption-tools" ref={captionTools} onToggle={event=>{
              if(event.currentTarget.open && transcriptOpen)setTranscriptOpen(false)
            }} onKeyDown={event=>{
              if(event.key!=='Escape')return
              event.currentTarget.open=false
              event.currentTarget.querySelector('summary')?.focus()
            }}>
              <summary className="experience-control"><ExperienceIcon kind="captions" /><span>{t(['Legendas','Captions'])}</span></summary>
              <div className="experience-caption-options" role="group" aria-label={t(['Opções de legenda','Caption options'])}>
                <button type="button" className="experience-control" aria-pressed={captions} onClick={()=>setCaptions(!captions)}>{t(['Mostrar legendas','Show captions'])}</button>
                {captions&&<>
                  <button type="button" className="experience-control" onClick={()=>{
                    if(!held){setCursor({beat,lang,index});speech.stop()}
                    else if(speech.status==='complete'){setCursor({beat,lang,index});speech.stop()}
                    setHeld(!held)
                  }}>{held?t(['Continuar legendas','Resume captions']):t(['Pausar legendas','Pause captions'])}</button>
                  <div className="experience-caption-steps">
                    <button type="button" className="experience-control" onClick={()=>{if(index>0)changeCaption(index-1)}} aria-disabled={index===0}>{t(['Anterior','Previous'])}</button>
                    <span aria-hidden="true">{index+1} / {units.length}</span>
                    <button type="button" className="experience-control" onClick={()=>{if(index<units.length-1)changeCaption(index+1)}} aria-disabled={index>=units.length-1}>{t(['Próxima','Next'])}</button>
                  </div>
                  <button type="button" className="experience-control" onClick={()=>{
                    speech.stop()
                    setCursor({beat,lang,index:0})
                    setHeld(false)
                  }}>{t(['Rever trecho','Replay passage'])}</button>
                </>}
              </div>
            </details>
            <button type="button" className="experience-control" onClick={restart} aria-label={t(['Voltar ao início','Back to beginning'])}><ExperienceIcon kind="restart" /></button>
          </div>
          <button type="button" ref={transcriptTrigger} className="experience-control experience-transcript-trigger" onClick={toggleTranscript} aria-expanded={transcriptOpen} aria-controls="experience-transcript"><ExperienceIcon kind="transcript" /><span>{t(['Transcrição','Transcript'])}</span></button>
          </div>
          <div id="experience-transcript" className="experience-transcript-copy" ref={transcript} hidden={!transcriptOpen}
            role="region" aria-label={t(['Transcrição completa','Full transcript'])}
            onKeyDown={event=>{if(event.key==='Escape'){event.stopPropagation();toggleTranscript()}}}>
            {transcriptOpen&&<>
              <header>
                <button type="button" onClick={showTranscriptPosition}>{t(['Trecho atual','Current passage'])}</button>
                <button type="button" onClick={toggleTranscript}>{t(['Fechar','Close'])}</button>
              </header>
              <p>{t(['A história do Bitcoin e o convite à prática. Nenhuma transação real.','The story of Bitcoin and an invitation to practice. No real transactions.'])}</p>
              {opening.map(paragraph)}
              {history.map(event=><section key={event.year}>
                <h2>{event.year} · {t(event.title)}</h2>
                {event.narration.map(paragraph)}
                <p><a href={event.source[1]} target="_blank" rel="noreferrer">{event.source[0]}</a></p>
                {event.year===2009&&<p><a href={earlyEconomySource[1]} target="_blank" rel="noreferrer">{earlyEconomySource[0]}</a></p>}
              </section>)}
              {invitation.map(paragraph)}
              {practical.map(section=><section key={section.id}><h2>{t(section.title)}</h2>
                {section.lines.map(paragraph)}
              </section>)}
              {walletStory.map(section=><section key={section.id}><h2>{t(section.title)}</h2>
                {section.lines.map(paragraph)}
              </section>)}
              {transactionStory.map(section=><section key={section.id}><h2>{t(section.title)}</h2>
                {section.lines.map(paragraph)}
              </section>)}
              {securityStory.map(section=><section key={section.id}><h2>{t(section.title)}</h2>
                {section.lines.map(paragraph)}
              </section>)}
              <section><h2>{t(finaleTitle)}</h2>{finaleLines.map(paragraph)}</section>
            </>}
          </div>
        <progress ref={progressBar} max={100} value={0} aria-label={t(['Progresso da experiência','Experience progress'])} />
        {!cue.end&&<span className="experience-scroll-hint">{t(['Role para explorar','Scroll to explore'])}<span aria-hidden="true"> ↓</span></span>}
      </div>
    </div>
    {selected&&<DiscoveryDialog id={selected} lang={lang} onDismiss={dismissDiscovery}
      onState={value=>{
        director.current?.simulate(selected,value)
        if(selected!=='coin'&&selected!=='fees')sound.current?.discovery()
      }}/>}
  </main>
}

function ExperienceIcon({kind}:{kind:'play'|'pause'|'captions'|'restart'|'transcript'|'sound'|'muted'}) {
  return <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {kind==='play'?<path d="M8 5l12 7-12 7z" fill="currentColor"/>:kind==='pause'?<path d="M9 5v14m6-14v14" />:
      kind==='transcript'?<path d="M6 3h9l3 3v15H6zM9 9h6m-6 4h6m-6 4h4"/>:
      kind==='restart'?<path d="M4 11a8 8 0 1 1 2.7 7M4 5v6h6"/>:
      kind==='sound'||kind==='muted'?<><path d="M3 10h4l5-4v12l-5-4H3z"/>{kind==='sound'?<path d="M15 9a4 4 0 0 1 0 6m3-8a7 7 0 0 1 0 10"/>:<path d="m16 10 4 4m0-4-4 4"/>}</>:
      <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 11h4m2 0h4M7 14h6m2 0h2"/></>}
  </svg>
}
