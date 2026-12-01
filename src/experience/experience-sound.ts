import { finaleSpan, finaleStart } from './finale-story'
import { historyStart, historyStep, practiceStart } from './history-story'
import { walletStart } from './wallet-story'
import { transactionStart } from './transaction-story'
import { securityStart } from './security-story'

const scenes = [
  { at: 0, frequency: 62 },
  { at: historyStart, frequency: 74 },
  { at: practiceStart, frequency: 93 },
  { at: walletStart, frequency: 69 },
  { at: transactionStart, frequency: 82 },
  { at: securityStart, frequency: 58 },
  { at: finaleStart, frequency: 65 },
]

const cues = [
  { at: .038, frequency: 790, length: .42, volume: .055 },
  { at: historyStart, frequency: 1140, length: .26, volume: .046 },
  { at: historyStart+historyStep, frequency: 975, length: .22, volume: .032 },
  { at: historyStart+historyStep*4, frequency: 820, length: .22, volume: .03 },
  { at: historyStart+historyStep*7, frequency: 1020, length: .22, volume: .031 },
  { at: practiceStart, frequency: 610, length: .26, volume: .04 },
  { at: walletStart, frequency: 1060, length: .22, volume: .039 },
  { at: transactionStart, frequency: 910, length: .23, volume: .038 },
  { at: securityStart, frequency: 580, length: .26, volume: .038 },
  { at: finaleStart, frequency: 690, length: .35, volume: .042 },
  { at: finaleStart+finaleSpan*.68, frequency: 420, length: .38, volume: .052 },
]

export function createExperienceSound(context: AudioContext, initial: number) {
  const output=context.createGain(), bed=context.createGain()
  const low=context.createOscillator(), upper=context.createOscillator()
  output.gain.value=0
  bed.gain.value=.015
  const overtone=context.createGain()
  overtone.gain.value=.26
  low.frequency.value=scenes[0].frequency
  upper.frequency.value=scenes[0].frequency*1.5
  low.connect(bed);upper.connect(overtone);overtone.connect(bed)
  bed.connect(output);output.connect(context.destination)
  low.start();upper.start()

  const noise=context.createBuffer(1,Math.ceil(context.sampleRate*.5),context.sampleRate)
  const samples=noise.getChannelData(0)
  let seed=279
  for(let i=0;i<samples.length;i++){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0
    samples[i]=seed/2147483648-1
  }
  let previous=initial
  let frequency=0
  let lastCue=-Infinity
  let duck=false

  function mix() {
    output.gain.setTargetAtTime(document.hidden ? 0 : duck ? .34 : 1,context.currentTime,.12)
  }
  function play(frequency:number,length:number,volume:number) {
    const now=context.currentTime
    if(document.hidden || now-lastCue<.5)return
    lastCue=now
    const source=context.createBufferSource(), filter=context.createBiquadFilter(), level=context.createGain()
    source.buffer=noise
    filter.type='bandpass'
    filter.frequency.setValueAtTime(frequency,now)
    filter.frequency.exponentialRampToValueAtTime(frequency*.6,now+length)
    filter.Q.value=.85
    level.gain.setValueAtTime(0,now)
    level.gain.linearRampToValueAtTime(volume,now+.028)
    level.gain.exponentialRampToValueAtTime(.0001,now+length)
    source.connect(filter);filter.connect(level);level.connect(output)
    source.onended=()=>{source.disconnect();filter.disconnect();level.disconnect()}
    source.start(now);source.stop(now+length)
  }
  function move(progress:number,silent=false) {
    const scene=scenes.reduce((active,item)=>progress>=item.at?item:active)
    if(scene.frequency!==frequency){
      frequency=scene.frequency
      low.frequency.setTargetAtTime(frequency,context.currentTime,.45)
      upper.frequency.setTargetAtTime(frequency*1.5,context.currentTime,.45)
    }
    if(!silent&&progress>previous&&progress-previous<.18){
      const cue=cues.reduce<typeof cues[number]|undefined>(
        (last,item)=>previous<item.at&&progress>=item.at?item:last,undefined,
      )
      if(cue)play(cue.frequency,cue.length,cue.volume)
    }
    previous=progress
  }
  move(initial,true)
  mix()
  return {
    move,
    discovery(){play(1350,.16,.032)},
    duck(value:boolean){duck=value;mix()},
    mix,
  }
}
