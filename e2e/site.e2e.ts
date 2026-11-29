import { expect, test } from '@playwright/test'

const WIDTHS = [1440, 1100, 900, 375, 320]

for (const width of WIDTHS) {
  test(`no horizontal scroll at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    const over = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)
    expect(over).toBeLessThanOrEqual(0)
  })
}

for (const width of [1100, 1440]) {
  test(`about card has no dead space at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    const gap = await page.evaluate(() => {
      const p = document.querySelector('.about .me > p:last-of-type')!.getBoundingClientRect()
      const img = document.querySelector('.about .me .chibi')!.getBoundingClientRect()
      return img.top - p.bottom
    })
    expect(gap).toBeLessThanOrEqual(48)
  })
}

test('collapsed sidebar survives a reload', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await page.getByRole('button', { name: 'Collapse sidebar' }).click()
  await page.reload()
  await expect(page.getByRole('button', { name: 'Expand sidebar' })).toBeVisible()
})

test('mobile drawer opens, Escape closes it and focus returns', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')
  const menu = page.getByRole('button', { name: 'Open menu' })
  await menu.click()
  await expect(page.locator('html')).toHaveClass(/nav/)
  await page.keyboard.press('Escape')
  await expect(page.locator('html')).not.toHaveClass(/(^|\s)nav(\s|$)/)
  await expect(menu).toBeFocused()
})

test('sidebar How I work opens that hero tab', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 })
  await page.goto('/')
  await page.getByRole('link', { name: 'How I work' }).click()
  await expect(page.getByRole('tab', { name: 'How I work' })).toHaveAttribute('aria-selected', 'true')
})

test('reduced motion: projects do not auto-cycle', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const first = page.locator('#p1 button[aria-pressed="true"]')
  const before = await first.textContent()
  await page.waitForTimeout(4000)
  expect(await first.textContent()).toBe(before)
})

test('content is visible with JavaScript disabled', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false })
  const page = await ctx.newPage()
  await page.goto('/')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await expect(page.locator('#systems')).toBeVisible()
  await ctx.close()
})

test('no console errors', async ({ page }) => {
  const errors: string[] = []
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto('/')
  await page.waitForTimeout(1000)
  expect(errors).toEqual([])
})
