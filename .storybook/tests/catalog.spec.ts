import { test, expect } from '@playwright/test'
import axe from 'axe-core'
for (const lang of ['portuguese','english']) {
  test('converter '+lang+' · keyboard, validation and targeted axe', async ({page}) => {
    await page.goto('/iframe.html?id=learning-satoshi-converter--'+lang+'&viewMode=story')
    const input = page.getByRole('textbox')
    await expect(input).toBeVisible()
    await expect(page.locator('.lab')).toHaveCSS('background-color', 'rgb(247, 147, 26)')
    await input.focus()
    await expect(input).toBeFocused()
    await input.fill('abc')
    await expect(input).toHaveAttribute('aria-invalid','true')
    await expect(page.getByRole('status')).toBeVisible()
    await input.fill('1000')
    await expect(input).toHaveAttribute('aria-invalid','false')
    await expect(page.locator('html')).toHaveAttribute('lang', lang === 'portuguese' ? 'pt-BR' : 'en')
    await page.addScriptTag({content:axe.source})
    const violations = await page.evaluate(async () => {
      const result = await (window as any).axe.run(document.querySelector('#storybook-root'), {runOnly:{type:'rule',values:['color-contrast','label','button-name','label-content-name-mismatch']}})
      return result.violations.map((v:any)=>({id:v.id, nodes:v.nodes.map((n:any)=>n.target)}))
    })
    expect(violations).toEqual([])
    expect(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth+1)).toBeTruthy()
  })
}
test('CTA focus and real navigation target', async ({page})=>{
  await page.goto('/iframe.html?id=actions-signature-cta--portuguese&viewMode=story')
  const link = page.getByRole('link',{name:'Começar a aprender'})
  await expect(link).toHaveAttribute('href','/chapter/1')
  await link.focus()
  await expect(link).toBeFocused()
})
test('original art loads',async ({page})=>{
  await page.goto('/iframe.html?id=artwork-chapter-art--informative&viewMode=story')
  const image = page.getByRole('img',{name:'Illustration of a key'})
  await expect(image).toBeVisible()
  await expect.poll(()=>image.evaluate((el:HTMLImageElement)=>el.naturalWidth)).toBeGreaterThan(0)
})
