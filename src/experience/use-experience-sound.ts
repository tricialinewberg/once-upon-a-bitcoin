import { useEffect, useRef, useState } from 'react'
import type { createExperienceSound } from './experience-sound'

export function useExperienceSound(progress:()=>number, narrated:boolean) {
  const context=useRef<AudioContext|null>(null)
  const sound=useRef<ReturnType<typeof createExperienceSound>|null>(null)
  const currentNarration=useRef(narrated)
  currentNarration.current=narrated
  const [status,setStatus]=useState<'off'|'starting'|'on'|'unavailable'>('off')

  function close() {
    const active=context.current
    context.current=null
    sound.current=null
    if(active)void active.close().catch(()=>{})
  }
  function stop() {
    close()
    setStatus('off')
  }
  useEffect(()=>{
    const update=()=>sound.current?.mix()
    document.addEventListener('visibilitychange',update)
    return ()=>{document.removeEventListener('visibilitychange',update);close()}
  },[])
  useEffect(()=>sound.current?.duck(narrated),[narrated])

  function toggle() {
    if(context.current){stop();return}
    let active:AudioContext
    try {active=new AudioContext()}
    catch {setStatus('unavailable');return}
    context.current=active
    setStatus('starting')
    // Resume inside the gesture. Synthesis code itself can load afterward.
    void Promise.all([active.resume(),import('./experience-sound')]).then(([,module])=>{
      if(context.current!==active)return
      sound.current=module.createExperienceSound(active,progress())
      sound.current.duck(currentNarration.current)
      setStatus('on')
    }).catch(()=>{
      if(context.current!==active)return
      close()
      setStatus('unavailable')
    })
  }
  return {status,toggle,sound,stop}
}
