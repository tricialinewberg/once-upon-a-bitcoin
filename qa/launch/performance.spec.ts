import { test, expect } from '@playwright/test'
import { mkdir, writeFile } from 'node:fs/promises'
const median=(a:number[])=>[...a].sort((x,y)=>x-y)[Math.floor(a.length/2)]
test('Chapter II cold-load performance with normal motion',async({browser})=>{
 const samples=[]
 for(let i=0;i<3;i++){
  const context=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:1,isMobile:true,hasTouch:true,reducedMotion:'no-preference'})
  const page=await context.newPage()
  const cdp=await context.newCDPSession(page)
  await cdp.send('Emulation.setCPUThrottlingRate',{rate:4})
  await page.addInitScript(()=>{
   localStorage.setItem('language','pt')
   const tasks:{start:number;duration:number}[]=[]
   Object.assign(window,{__launchTasks:tasks})
   new PerformanceObserver(list=>list.getEntries().forEach(e=>tasks.push({start:e.startTime,duration:e.duration}))).observe({type:'longtask',buffered:true})
  })
  await page.goto('/chapter/2',{waitUntil:'domcontentloaded'})
  await expect(page.locator('.scene-coin')).toBeVisible()
  await page.locator('.scene-coin').scrollIntoViewIfNeeded()
  await page.waitForTimeout(10000)
  const before=await page.evaluate(()=>({tasks:(window as any).__launchTasks as {start:number;duration:number}[],live:!!document.querySelector('.scene-coin [data-coin-ready]')}))
  const input=page.locator('.lab input:not([type=range])')
  await input.scrollIntoViewIfNeeded()
  const start=Date.now()
  await input.fill('1000')
  await expect(input).toHaveValue('1000')
  const sample={run:i+1,liveCoin:before.live,observedLongTaskMs:Math.round(before.tasks.reduce((s,t)=>s+Math.max(0,t.duration-50),0)),longestTaskMs:Math.round(Math.max(0,...before.tasks.map(t=>t.duration))),inputAutomationMs:Date.now()-start}
  samples.push(sample)
  await context.close()
 }
 const summary={conditions:'Chromium software WebGL, 390x844, CPU slowdown 4x, normal motion, cold contexts, 10s observation after coin scroll. Long-task blocking sum is not Lighthouse TBT; input automation timing is not INP.',samples,medianObservedBlockingMs:median(samples.map(s=>s.observedLongTaskMs)),medianLongestTaskMs:median(samples.map(s=>s.longestTaskMs))}
 console.log('LAUNCH_PERF '+JSON.stringify(summary))
 await mkdir('launch-evidence',{recursive:true})
 await writeFile('launch-evidence/chapter-ii-performance.json',JSON.stringify(summary,null,2))
})
