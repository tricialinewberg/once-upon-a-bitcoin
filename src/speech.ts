import { useLayoutEffect, useRef, useState } from 'react'
import { locale, type Language } from './content'

type Status = 'idle' | 'playing' | 'paused' | 'complete' | 'unavailable' | 'error'

function chooseLocalVoice(voices: SpeechSynthesisVoice[], lang: Language) {
  const target = locale(lang).toLowerCase()
  const tag = (voice: SpeechSynthesisVoice) => voice.lang.toLowerCase().replaceAll('_','-')
  const score = (voice: SpeechSynthesisVoice) =>
    (/\b(?:natural|enhanced|premium|neural)\b/i.test(voice.name) ? 20 : 0) +
    (tag(voice)===target ? 10 : 0) + (voice.default ? 1 : 0)
  return voices.filter(voice => voice.localService &&
    (lang==='pt' ? tag(voice)==='pt-br' : /^en(?:-|$)/.test(tag(voice))))
    .sort((a,b)=>score(b)-score(a))[0]
}

function spokenCaption(text: string, lang: Language) {
  const acronyms = lang==='pt'
    ? {BTC:'bê tê cê',P2P:'pê dois pê',UTXO:'u tê xis ó',vB:'bytes virtuais'}
    : {BTC:'B T C',P2P:'P two P',UTXO:'U T X O',vB:'virtual bytes'}
  return text
    .replace(/\b(?:BTC|P2P|UTXO|vB)\b/g,term=>acronyms[term as keyof typeof acronyms])
    .replace(/\bBIP\s*-?\s*(\d+)\b/gi,(_term,number)=>lang==='pt'?`bip ${number}`:`B I P ${number}`)
}

export function useSpeech(lang: Language, cinematic = false) {
  const [status,setStatus] = useState<Status>('idle')
  const [index,setIndex] = useState(0)
  const generation = useRef(0)
  const scheduled = useRef<number | undefined>(undefined)
  const utterance = useRef<SpeechSynthesisUtterance>(null)
  const session = useRef<{segments:string[]; rate:number; volume:number} | null>(null)
  const engine = () => 'speechSynthesis' in window ? window.speechSynthesis : null
  function cancel() {
    generation.current++
    window.clearTimeout(scheduled.current)
    scheduled.current = undefined
    if (utterance.current) engine()?.cancel()
    utterance.current = null
  }
  useLayoutEffect(() => {
    engine()?.getVoices()
    session.current = null
    setIndex(0)
    setStatus('idle')
    return cancel
  },[lang])
  function stop() {
    cancel()
    session.current = null
    setIndex(0)
    setStatus('idle')
  }
  function play(segments:string[],start=0,rate=1,volume=1) {
    cancel()
    session.current = {segments,rate,volume}
    const service = engine()
    const voice = chooseLocalVoice(service?.getVoices() ?? [],lang)
    setIndex(start)
    if (!service || !voice || typeof SpeechSynthesisUtterance !== 'function') {setStatus('unavailable'); return}
    const id = generation.current
    function speak(i:number) {
      if (id !== generation.current) return
      if (i >= segments.length) {utterance.current=null;setStatus('complete');return}
      const next = new SpeechSynthesisUtterance(cinematic?spokenCaption(segments[i],lang):segments[i])
      next.lang = voice!.lang
      next.voice = voice!
      next.rate = rate
      next.volume = volume
      next.onend = () => {
        if(id!==generation.current || utterance.current!==next)return
        utterance.current=null
        if(!cinematic || i===segments.length-1){speak(i+1);return}
        const unit=segments[i].trimEnd()
        const gap=/[.!?]$/.test(unit)?280:/[,;:]$/.test(unit)?155:85
        scheduled.current=window.setTimeout(()=>{
          scheduled.current=undefined
          speak(i+1)
        },gap)
      }
      next.onerror = () => {if(id===generation.current && utterance.current===next){utterance.current=null;setStatus('error')}}
      utterance.current = next
      setIndex(i)
      setStatus('playing')
      try {service!.speak(next)}
      catch {utterance.current=null;setStatus('error')}
    }
    speak(start)
  }
  function pause() {
    // Resuming at the start of the current paragraph works on engines without native pause.
    cancel()
    setStatus('paused')
  }
  function resume(rate=session.current?.rate,volume=session.current?.volume) {
    if (session.current) play(session.current.segments,index,rate,volume)
  }
  return {status,index,play,pause,resume,stop}
}
