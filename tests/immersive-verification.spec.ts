import { expect, test } from '@playwright/test'

test('peer verification remains usable in reading mode and restores the scroll anchor', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/experience')
  await expect(page.locator('[data-visual=still]')).toBeVisible()
  await page.evaluate(() => {
    const experience = document.querySelector<HTMLElement>('main.experience')!
    const viewport = document.querySelector<HTMLElement>('.experience-viewport')!
    window.scrollTo(0, (experience.offsetHeight - viewport.clientHeight) * 1.186 / 4.925)
  })
  const trigger = page.locator('.experience-discovery[data-discovery=ledger]')
  await expect(trigger).toBeVisible()
  const scroll = await page.evaluate(() => scrollY)
  await trigger.press('Enter')
  const sheet = page.getByRole('dialog')
  await expect(sheet).toContainText('Simulação simplificada')
  await sheet.getByRole('button', { name: 'Saída disponível' }).press('Enter')
  await expect(sheet.getByRole('status')).toContainText('Nó A: passa. Nó B: passa.')
  await sheet.getByRole('button', { name: 'Saída já gasta' }).press('Enter')
  await expect(sheet.getByRole('status')).toContainText('Nó A: rejeita. Nó B: rejeita.')
  await page.keyboard.press('Escape')
  await expect(trigger).toBeFocused()
  expect(Math.abs((await page.evaluate(() => scrollY)) - scroll)).toBeLessThanOrEqual(1)
})
