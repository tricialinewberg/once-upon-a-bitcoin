import {test,expect} from '@playwright/test'
for(const lang of ['pt','en'] as const){
  test('converter '+lang+' · production vs catalog computed visual contract',async({page,context},info)=>{
    await page.addInitScript(l=>localStorage.setItem('language',l),lang)
    await page.goto('/chapter/2')
    const story=await context.newPage()
    await story.goto('http://127.0.0.1:6006/iframe.html?id=learning-satoshi-converter--'+(lang==='pt'?'portuguese':'english')+'&viewMode=story')
    for(const p of [page,story]){
      await expect(p.locator('.lab input:not([type=range])')).toBeVisible()
      await p.locator('.lab input:not([type=range])').fill('1000')
      await p.evaluate(()=>document.fonts.ready)
    }
    const read=async(p:typeof page)=>p.locator('.lab').evaluate(el=>{
      const get=(e:Element,props:string[])=>Object.fromEntries(props.map(k=>[k,getComputedStyle(e).getPropertyValue(k)]))
      const input=el.querySelector('input')!, button=el.querySelector('button')!
      return {panel:get(el,['background-color','color','border-top-left-radius']),input:get(input,['color','background-color','border-top-color','font-family','min-height']),button:get(button,['color','background-color','font-family','min-height']),result:el.querySelector('dd')?.textContent}
    })
    const actual=await read(page),catalog=await read(story)
    await info.attach('computed-parity',{body:JSON.stringify({lang,actual,catalog},null,2),contentType:'application/json'})
    await expect(catalog).toEqual(actual)
    await story.close()
  })
}
