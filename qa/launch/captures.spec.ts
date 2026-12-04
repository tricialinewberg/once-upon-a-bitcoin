import { test, expect } from '@playwright/test'
import { mkdir, writeFile } from 'node:fs/promises'
for(const viewport of [{width:1440,height:900},{width:390,height:844}]){
 test('first-party immersive captures '+viewport.width,async({browser})=>{
  const context=await browser.newContext({viewport,deviceScaleFactor:1,reducedMotion:'no-preference',isMobile:viewport.width<500,hasTouch:viewport.width<500})
  const page=await context.newPage()
  await page.addInitScript(()=>localStorage.setItem('language','pt'))
  await page.goto('/experience',{waitUntil:'domcontentloaded'})
  const visual=page.locator('.experience-viewport')
  await expect(visual).toBeVisible()
  await expect(visual).toHaveAttribute('data-visual',/^(ready|fallback)$/, {timeout:90000})
  await page.evaluate(()=>document.fonts.ready)
  await mkdir('launch-evidence',{recursive:true})
  const mode=await visual.getAttribute('data-visual')
  const captures=[]
  for(const fraction of [0,.25,.55,.8]){
   await page.evaluate(f=>window.scrollTo({top:(document.documentElement.scrollHeight-innerHeight)*f,behavior:'instant'}),fraction)
   await page.waitForTimeout(1500)
   const filename='immersive-'+viewport.width+'-'+Math.round(fraction*100)+'-'+mode+'.png'
   await page.screenshot({path:'launch-evidence/'+filename})
   captures.push(filename)
  }
  console.log('LAUNCH_CAPTURE '+JSON.stringify({viewport,mode,captures}))
  await writeFile('launch-evidence/immersive-'+viewport.width+'.json',JSON.stringify({viewport,mode,captures,source:'First-party application /experience; no third-party screenshots deliberately included; visual inspection before publication required.'},null,2))
  await context.close()
 })
}
