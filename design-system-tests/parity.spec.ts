import { test,expect } from '@playwright/test'
import axe from 'axe-core'
const routes=['/',...Array.from({length:7},(_,i)=>'/chapter/'+(i+1))]
for(const lang of ['pt','en']) for(const width of [320,390,1440]) for(const route of routes) test(lang+' '+width+' '+route,async({page})=>{
  await page.setViewportSize({width,height:width===1440?900:844})
  await page.addInitScript(l=>localStorage.setItem('language',l),lang)
  await page.goto(route)
  await expect(page.locator('html')).toHaveAttribute('lang',lang==='pt'?'pt-BR':'en')
  await expect(page.locator('main')).toBeVisible()
  await page.evaluate(()=>document.fonts.ready)
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2)).toBe(true)
  await page.evaluate(axe.source)
  const violations=await page.evaluate(async()=>{const a=(window as any).axe;const r=await a.run(document,{runOnly:{type:'rule',values:['color-contrast','label-content-name-mismatch']}});return r.violations.map((v:any)=>({id:v.id,nodes:v.nodes.map((n:any)=>n.target)}))})
  expect(violations).toEqual([])
})
test('keyboard chapter menu and disclosure',async({page})=>{
  await page.goto('/')
  const trigger=page.locator('.menu-toggle')
  await trigger.focus()
  await page.keyboard.press('Enter')
  await expect(trigger).toHaveAttribute('aria-expanded','true')
  await page.keyboard.press('Escape')
  await expect(trigger).toHaveAttribute('aria-expanded','false')
  await expect(trigger).toBeFocused()
})
for(const lang of ['pt','en']) for(const width of [390,1440]) test('immersive fallback '+lang+' '+width,async({page})=>{
  await page.setViewportSize({width,height:width===390?844:900})
  await page.addInitScript(l=>localStorage.setItem('language',l),lang)
  await page.goto('/experience')
  await expect(page.locator('.experience-top')).toBeVisible({timeout:30000})
  await expect(page.locator('.experience-dock')).toBeVisible()
  expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2)).toBe(true)
})
