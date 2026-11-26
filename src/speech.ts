import { useLayoutEffect, useRef, useState } from 'react'
import { locale, type Language } from './content'

type Status = 'idle' | 'playing' | 'paused' | 'complete' | 'unavailable' | 'error'

export function useSpeech(lang: Language) {
  const [status,setStatus] = useState<Status>('idle')
  const [index,setIndex] = useState(0)
  const generation = useRef(0)
  const utterance = useRef<SpeechSynthesisUtterance>(null)
  const session = useRef<{segments:string[]; rate:number; volume:number} | null>(null)
  const engine = () => 'speechSynthesis' in window ? window.speechSynthesis : null
  function cancel() {
    generation.current++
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
    const target = locale(lang).toLowerCase()
    const voices = service?.getVoices().filter(voice => voice.localService && (lang === 'pt'
      ? voice.lang.toLowerCase().replace('_','-') === 'pt-br'
      : /^en(?:-|_|$)/i.test(voice.lang))) ?? []
    const voice = voices.find(v => v.lang.toLowerCase() === target) ?? voices[0]
    setIndex(start)
    if (!service || !voice || typeof SpeechSynthesisUtterance !== 'function') {setStatus('unavailable'); return}
    const id = generation.current
    function speak(i:number) {
      if (id !== generation.current) return
      if (i >= segments.length) {utterance.current=null;setStatus('complete');return}
      const next = new SpeechSynthesisUtterance(segments[i])
      next.lang = voice!.lang
      next.voice = voice!
      next.rate = rate
      next.volume = volume
      next.onend = () => speak(i+1)
      next.onerror = () => {if(id===generation.current){utterance.current=null;setStatus('error')}}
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
