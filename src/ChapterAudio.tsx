import { useId, useState, type RefObject } from 'react'
import { pick, type Language } from './content'
import { useSpeech } from './speech'

const excluded = '[data-audio-exclude], nav, button, input, select, progress, svg, canvas, [aria-hidden="true"], [hidden], [inert], .sr-only, .history-events, .history-all + .history-all, .transfer-step, .wallet-demo-count, .results, .feedback, .choice input, .backup-card'

function readingCopy(node: HTMLElement) {
  const copy = node.cloneNode(true) as HTMLElement
  copy.querySelectorAll(excluded).forEach(child => child.remove())
  return (copy.textContent ?? '').replace(/\s+/g,' ').replace(/\s*↗$/,'').trim()
}

function collect(root: HTMLElement | null, lang: Language) {
  if (!root) return []
  const groups: { title:string; items:string[] }[] = []
  let group: { title:string; items:string[] } | undefined
  const seen = new Set<string>()
  const push = (text:string) => {
    if (!text || seen.has(text)) return
    group ??= {title:root.querySelector('h1')?.textContent ?? '',items:[]}
    if (!groups.includes(group)) groups.push(group)
    group.items.push(text)
    seen.add(text)
  }
  for (const node of root.querySelectorAll<HTMLElement>('h1,h2,h3,h4,p,li,table,summary,figcaption,label.choice,.benefit-mobile')) {
    if (node.closest(excluded) || node.parentElement?.closest('table, li, .benefit-mobile') || node.closest('.benefit-desktop')) continue
    if (node.matches('.benefit-mobile')) {
      for (const row of node.querySelectorAll('.benefit-row')) {
        push(row.querySelector('button')?.textContent?.trim() ?? '')
        const body=row.querySelector<HTMLElement>('p')
        if(body)push(readingCopy(body))
      }
      continue
    }
    if (node instanceof HTMLTableElement) {
      const headers = [...node.querySelectorAll('thead th')].map(x => readingCopy(x as HTMLElement))
      for (const row of node.querySelectorAll('tbody tr')) {
      push([...row.children].map((cell,i) => [headers[i],readingCopy(cell as HTMLElement)].filter(Boolean).join(': ')).join('. '))
      }
      continue
    }
    const text = readingCopy(node)
    if (node.matches('h1,h2') && text && !seen.has(text)) group = {title:text,items:[]}
    push(text)
    if (node.matches('.custody-demo h3')) {
      push(pick(lang,[
        'Na comparação, selecione Corretora ou Autocustódia para descobrir quem pode movimentar o saldo e o que acontece se saques forem bloqueados.',
        'In the comparison, choose Exchange or Self-custody to see who can move the balance and what happens if withdrawals are blocked.',
      ]))
    }
  }
  return groups
}

export function ChapterAudio({lang,chapter}: {lang:Language;chapter:RefObject<HTMLElement|null>}) {
  const id = useId()
  const [open,setOpen] = useState(false)
  const [groups,setGroups] = useState<ReturnType<typeof collect>>([])
  const [rate,setRate] = useState(1)
  const [section,setSection] = useState(0)
  const speech = useSpeech(lang)
  const t = (copy:[string,string]) => pick(lang,copy)
  const segments = groups.flatMap(group => group.items)
  const offsets = groups.map((_,i) => groups.slice(0,i).reduce((n,g)=>n+g.items.length,0))
  const currentSection = offsets.filter(offset => offset <= speech.index).length - 1
  const active = speech.status === 'playing' || speech.status === 'paused'
  const selected = active ? Math.max(0,currentSection) : section
  const passage = speech.status==='complete'?segments.length:active?speech.index+1:segments.length?(offsets[section] ?? 0)+1:0
  return <div className="chapter-audio" data-audio-exclude>
    <button type="button" className="audio-trigger" aria-expanded={open} aria-controls={id} onClick={()=>{
      if(open) speech.stop()
      else {setGroups(collect(chapter.current,lang));setSection(0)}
      setOpen(!open)
    }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M4 13v-2a8 8 0 1 1 16 0v2M4 12h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H4zm16 0h-2a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h2z"/></svg>{t(['Ouvir capítulo','Listen to chapter'])}</button>
    <div id={id} className="audio-panel" hidden={!open}>
      <div className="audio-mast">
        <button type="button" className="audio-play" disabled={!segments.length}
          aria-label={speech.status==='playing'?t(['Pausar','Pause']):speech.status==='paused'?t(['Continuar','Resume']):t(['Reproduzir','Play'])}
          onClick={()=>speech.status==='playing'?speech.pause():speech.status==='paused'?speech.resume(rate):speech.play(segments,offsets[section],rate)}>
          <AudioIcon kind={speech.status==='playing'?'pause':'play'} />
        </button>
        <div className="audio-now">
          <p className="audio-state">{speech.status==='playing'?t(['Em reprodução','Playing']):speech.status==='paused'?t(['Em pausa','Paused']):speech.status==='complete'?t(['Concluído','Complete']):t(['Leitura do capítulo','Chapter audio'])}</p>
          <p className="audio-section-name">{groups[selected]?.title}</p>
        </div>
        <div className="audio-tools">
          <button type="button" className="audio-icon-button" aria-label={t(['Reiniciar','Restart'])} title={t(['Reiniciar','Restart'])}
            disabled={!segments.length} onClick={()=>{setSection(0);speech.play(segments,0,rate)}}><AudioIcon kind="restart" /></button>
          <button type="button" className="audio-icon-button" aria-label={t(['Parar','Stop'])} title={t(['Parar','Stop'])}
            disabled={!active} onClick={()=>{speech.stop();setSection(0)}}><AudioIcon kind="stop" /></button>
        </div>
      </div>
      <div className="audio-meter">
        <progress max={Math.max(1,segments.length)} value={passage} aria-label={t(['Posição da leitura por trecho','Reading position by passage'])} />
        <span>{t(['Trecho','Passage'])} {passage} / {segments.length}</span>
      </div>
      <div className="audio-options">
        <label className="audio-speed"><span>{t(['Velocidade','Speed'])}</span><select value={rate} onChange={event=>{
          const next=Number(event.target.value);setRate(next)
          if(speech.status==='playing')speech.play(segments,speech.index,next)
        }}>{[.75,1,1.25,1.5].map(speed=><option key={speed} value={speed}>{speed}×</option>)}</select></label>
        <details className="audio-sections">
          <summary>{t(['Escolher seção','Choose section'])}</summary>
          <fieldset><legend className="sr-only">{t(['Seções do capítulo','Chapter sections'])}</legend>
            {groups.map((group,i)=><label key={i}><input type="radio" name={id} checked={i===selected} onChange={()=>{
              setSection(i)
              if(speech.status==='playing')speech.play(segments,offsets[i],rate)
              else if(active)speech.stop()
            }} /><span>{group.title}</span></label>)}
          </fieldset>
        </details>
      </div>
      <p className="audio-help" role="status">{speech.status==='unavailable' ? t(['Nenhuma voz local em português do Brasil está disponível. Você pode continuar lendo o capítulo.','No local English voice is available. You can keep reading the chapter.']) :
        speech.status==='error' ? t(['Não foi possível reproduzir o áudio. Tente novamente ou continue a leitura.','Audio could not play. Try again or continue reading.']) :
        speech.status==='complete' ? t(['Leitura concluída.','Reading complete.']) : t(['Ao continuar, o trecho atual recomeça.','Resume restarts the current passage.'])}</p>
    </div>
  </div>
}

function AudioIcon({kind}: {kind:'play'|'pause'|'restart'|'stop'}) {
  return <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    {kind==='play' ? <path fill="currentColor" stroke="none" d="M8 4.8v14.4a.8.8 0 0 0 1.2.68l11.2-7.2a.8.8 0 0 0 0-1.36L9.2 4.12a.8.8 0 0 0-1.2.68Z"/> :
      kind==='pause' ? <path d="M9 5v14m6-14v14" strokeWidth="3"/> :
      kind==='stop' ? <rect x="6.5" y="6.5" width="11" height="11" rx="1.4"/> :
      <path d="M4 11a8 8 0 1 1 2.7 7M4 5v6h6"/>}
  </svg>
}
