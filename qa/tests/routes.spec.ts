import {test,expect} from '@playwright/test'
import axe from 'axe-core'
import { mkdir, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
const routes=['/',...Array.from({length:7},(_,i)=>'/chapter/'+(i+1)),'/experience']
for(const lang of ['pt','en'] as const)for(const route of routes){
  test(lang+' '+route+' · route QA',async({page},info)=>{
    await page.addInitScript(l=>localStorage.setItem('language',l),lang)
    await page.goto(route,{waitUntil:'domcontentloaded'})
    await expect(page.locator('main h1')).toHaveCount(1)
    await expect(page.locator('main h1')).toBeVisible()
    await expect(page.locator('html')).toHaveAttribute('lang',lang==='pt'?'pt-BR':'en')
    await page.evaluate(()=>document.fonts.ready)
    await page.addScriptTag({content:axe.source})
    const report=await page.evaluate(async()=>{
      const visible=(e:Element)=>{const s=getComputedStyle(e),r=e.getBoundingClientRect();return r.width>0&&r.height>0&&s.visibility!=='hidden'&&s.display!=='none'&&!e.closest('[inert],[hidden],[aria-hidden="true"]')}
      const target=[...document.querySelectorAll<HTMLElement>('button,summary,select,input,a[href]')].filter(e=>visible(e)&&!e.matches(':disabled')&&!e.closest('.prose'))
      const small=target.flatMap(e=>{
        if(e.matches('input[type=radio],input[type=checkbox]')&&e.closest('label'))e=e.closest('label')!
        const r=e.getBoundingClientRect()
        return r.width<24||r.height<24?[{tag:e.tagName,label:(e.getAttribute('aria-label')||e.textContent||'').trim().slice(0,100),width:Math.round(r.width),height:Math.round(r.height)}]:[]
      })
      const headings=[...document.querySelectorAll('main h1,main h2,main h3,main h4,main h5,main h6')].filter(visible).map(e=>({level:Number(e.tagName.slice(1)),text:e.textContent?.trim().slice(0,100)}))
      const skips=headings.filter((h,i)=>i>0&&h.level>headings[i-1].level+1)
      const result=await (window as any).axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']}})
      return {width:innerWidth,scrollWidth:document.documentElement.scrollWidth,heading:headings[0],headingSkips:skips,smallTargetCandidates:small,violations:result.violations.map((v:any)=>({id:v.id,impact:v.impact,nodes:v.nodes.map((n:any)=>({target:n.target,summary:n.failureSummary}))})),incomplete:result.incomplete.map((v:any)=>({id:v.id,count:v.nodes.length,nodes:v.nodes.map((n:any)=>({target:n.target,summary:n.failureSummary??null}))}))}
    })
    console.log('ROUTE_AUDIT '+JSON.stringify({route,lang,...report}))
    const dir=resolve(process.cwd(),'qa-results/routes')
    await mkdir(dir,{recursive:true})
    const stem=lang+'-'+(route==='/'?'home':route.slice(1).replaceAll('/','-'))+'-'+info.project.name
    await writeFile(resolve(dir,stem+'.json'),JSON.stringify({route,lang,...report},null,2))
    await page.screenshot({path:resolve(dir,stem+'.png'),animations:'disabled'})
    await info.attach('route-observation',{body:JSON.stringify({route,lang,...report},null,2),contentType:'application/json'})
    await info.attach('viewport',{body:await page.screenshot({animations:'disabled'}),contentType:'image/png'})
    // Keep browser-detected WCAG and best-practice findings as release regressions.
    expect(report.scrollWidth).toBeLessThanOrEqual(report.width+1)
    expect(report.headingSkips).toEqual([])
    expect(report.violations).toEqual([])
    // Candidate size alone is not WCAG 2.5.8 failure: spacing and inline exceptions apply.
  })
}
