import { expect, test } from '@playwright/test'
import { captionDuration, segmentCaption } from '../src/experience/captions'

test('caption units preserve every localized narrative passage', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/experience')
  for (const name of ['Transcrição', 'Transcript']) {
    await page.getByRole('button', { name, exact: true }).click()
    const passages = await page.locator('#experience-transcript p[id]').allTextContents()
    expect(passages.length).toBeGreaterThanOrEqual(84)
    for (const original of passages) {
      const units = segmentCaption(original)
      expect(units.join(' ')).toBe(original.trim().replace(/\s+/g, ' '))
      expect(units.every(unit => unit.length <= 57 && captionDuration(unit) >= 2000)).toBe(true)
    }
    await page.keyboard.press('Escape')
    if (name === 'Transcrição') await page.getByRole('button', { name: /Mudar para inglês/ }).click()
  }
})

test.describe('immersive reading controls', () => {
  test.use({ viewport: { width: 360, height: 640 }, hasTouch: true, reducedMotion: 'reduce' })

  test('reviews silent captions, opens the current passage, and preserves position', async ({ page }) => {
    await page.goto('/experience')
    await expect(page.locator('[data-visual=still]')).toBeVisible()
    await page.evaluate(() => {
      const experience = document.querySelector<HTMLElement>('.experience')!
      window.scrollTo(0, (experience.offsetHeight - innerHeight) * .83 / 4.925)
    })
    const caption = page.locator('.experience-caption')
    await expect(caption).toHaveAttribute('data-part', '0')
    await expect(caption).toHaveAttribute('data-part', '1', { timeout: 10000 })
    await page.locator('.experience-caption-tools summary').tap()
    await page.getByRole('button', { name: 'Pausar legendas' }).tap()
    await page.getByRole('button', { name: 'Anterior', exact: true }).tap()
    await expect(caption).toHaveAttribute('data-part', '0')
    await page.getByRole('button', { name: 'Mostrar legendas' }).tap()
    await expect(caption).toHaveCount(0)
    await page.getByRole('button', { name: 'Mostrar legendas' }).tap()
    await page.keyboard.press('Escape')
    const y = await page.evaluate(() => scrollY)
    const transcript = page.getByRole('button', { name: 'Transcrição', exact: true })
    await transcript.tap()
    await expect(page.locator('#experience-transcript [aria-current=true]')).toBeFocused()
    await page.keyboard.press('Escape')
    await expect(transcript).toBeFocused()
    const pt = await caption.innerText()
    const language = await page.getByRole('button', { name: /Mudar para inglês/ }).boundingBox()
    if (!language) throw new Error('Visible language control is required')
    await page.touchscreen.tap(language.x + language.width / 2, language.y + language.height / 2)
    await expect(caption).not.toHaveText(pt)
    expect(await page.evaluate(() => scrollY)).toBe(y)
  })

  test('starts speech only on request and ignores stale utterances after a seek', async ({ page }) => {
    await page.addInitScript(() => {
      const fake = {
        heard: [] as SpeechSynthesisUtterance[],
        getVoices: () => [{ lang: 'pt-BR', localService: true }, { lang: 'en-US', localService: true }],
        speak(next: SpeechSynthesisUtterance) { this.heard.push(next) },
        cancel() {},
      }
      Object.defineProperty(window, 'speechSynthesis', { value: fake })
      Object.defineProperty(window, 'SpeechSynthesisUtterance', {
        value: class { constructor(public text: string) {} },
      })
    })
    await page.goto('/experience')
    const heard = async () => page.evaluate(() => (speechSynthesis as SpeechSynthesis & { heard: SpeechSynthesisUtterance[] }).heard.map(utterance => utterance.text))
    const end = async (index: number) => page.evaluate(index => {
      const utterance = (speechSynthesis as SpeechSynthesis & { heard: SpeechSynthesisUtterance[] }).heard[index]
      utterance.onend?.call(utterance, new Event('end') as SpeechSynthesisEvent)
    }, index)
    expect(await heard()).toEqual([])
    const caption = page.locator('.experience-caption')
    await page.getByRole('button', { name: 'Reproduzir narração' }).click()
    await expect(caption).toHaveText((await heard())[0])
    await end(0)
    await expect.poll(async () => (await heard()).length).toBe(2)
    await expect(caption).toHaveText((await heard())[1])
    await page.evaluate(() => window.scrollTo(0, 1800))
    await expect(page.getByRole('button', { name: 'Reproduzir narração' })).toBeVisible()
    await end(1)
    expect(await heard()).toHaveLength(2)
  })
})
