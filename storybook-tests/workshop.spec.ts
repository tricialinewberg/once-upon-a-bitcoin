import { test, expect } from '@playwright/test'
const examples=[
 ['actions-signature-cta--portuguese','Começar a aprender'],
 ['actions-signature-cta--english','Start learning'],
 ['learning-calculator--converter-pt','0,00100000 BTC'],
 ['learning-calculator--converter-en','0.00100000 BTC'],
 ['learning-calculator--converter-invalid','Use um número inteiro entre 0 e 2.100.000.000.000.000 sats.'],
 ['learning-calculator--fee-pt','12.800 sats'],
 ['learning-calculator--fee-en','12,800 sats'],
 ['learning-calculator--fee-invalid','Use um inteiro positivo em sats.'],
 ['learning-scenario--backup-pt','Resposta correta'],
 ['learning-scenario--device-loss','Resposta insegura'],
 ['learning-scenario--scam','Resposta correta'],
 ['audio-chapter-player--open-pt','Velocidade'],
 ['audio-chapter-player--open-en','Speed'],
] as const
for (const width of [390,1440]) for(const [id,copy] of examples) test(id+' '+width,async({page})=>{
  await page.setViewportSize({width,height:width===390?844:900})
  const index=await page.request.get('/index.json')
  expect(index.ok()).toBeTruthy()
  const entries=(await index.json()).entries
  expect(entries[id], 'Story must exist in built index: '+id).toBeTruthy()
  const errors:string[]=[]
  page.on('pageerror',e=>errors.push(e.message))
  await page.goto('/iframe.html?id='+id+'&viewMode=story')
  try {
  await expect(page.getByText(copy,{exact:true}).first()).toBeVisible({timeout:30000})
  } catch(error) { console.error('Story runtime:',errors,await page.locator('body').innerText());throw error }
  const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>window.innerWidth+2)
  expect(overflow).toBe(false)
})
