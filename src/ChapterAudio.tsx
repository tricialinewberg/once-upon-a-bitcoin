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
  return <div className="chapter-audio" data-audio-exclude>
    <button type="button" className="audio-trigger" aria-expanded={open} aria-controls={id} onClick={()=>{
      if(open) speech.stop()
      else {setGroups(collect(chapter.current,lang));setSection(0)}
      setOpen(!open)
    }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M4 13v-2a8 8 0 1 1 16 0v2M4 12h2a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H4zm16 0h-2a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h2z"/></svg>{t(['Ouvir capítulo','Listen to chapter'])}</button>
    <div id={id} className="audio-panel" hidden={!open}>
      <div className="controls">
        {speech.status === 'playing' ? <button onClick={speech.pause}>{t(['Pausar','Pause'])}</button> :
          speech.status === 'paused' ? <button onClick={()=>speech.resume(rate)}>{t(['Continuar','Resume'])}</button> :
          <button disabled={!segments.length} onClick={()=>speech.play(segments,offsets[section],rate)}>{t(['Reproduzir','Play'])}</button>}
        <button disabled={!segments.length} onClick={()=>{setSection(0);speech.play(segments,0,rate)}}>{t(['Reiniciar','Restart'])}</button>
        <button disabled={!active} onClick={()=>{speech.stop();setSection(0)}}>{t(['Parar','Stop'])}</button>
      </div>
      <div className="audio-options">
        <label>{t(['Velocidade','Playback speed'])}<select value={rate} onChange={event=>{
          const next=Number(event.target.value);setRate(next)
          if(speech.status==='playing')speech.play(segments,speech.index,next)
        }}>{[.75,1,1.25,1.5].map(speed=><option key={speed} value={speed}>{speed}×</option>)}</select></label>
        <label>{t(['Seção','Section'])}<select value={selected} onChange={event=>{
          const next=Number(event.target.value);setSection(next)
          if(speech.status==='playing') speech.play(segments,offsets[next],rate)
          else if(active) speech.stop()
        }}>{groups.map((group,i)=><option key={i} value={i}>{group.title}</option>)}</select></label>
      </div>
      <progress max={Math.max(1,segments.length)} value={speech.status==='complete'?segments.length:active?speech.index:0} aria-label={t(['Progresso por trecho','Reading progress by passage'])} />
      <p className="audio-help" role="status">{speech.status==='unavailable' ? t(['Nenhuma voz local em português do Brasil está disponível. Você pode continuar lendo o capítulo.','No local English voice is available. You can keep reading the chapter.']) :
        speech.status==='error' ? t(['Não foi possível reproduzir o áudio. Tente novamente ou continue a leitura.','Audio could not play. Try again or continue reading.']) :
        speech.status==='complete' ? t(['Leitura concluída.','Reading complete.']) : t(['A voz depende do dispositivo. Ao continuar, o trecho atual recomeça.','Voice depends on your device. Resume restarts the current passage.'])}</p>
    </div>
  </div>
}
