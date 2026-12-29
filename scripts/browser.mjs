import { chromium } from 'playwright-core'
import assert from 'node:assert/strict'
export async function check(run) {
  const browser = await chromium.launch({
    executablePath: process.env.CHROME_BIN || '/usr/bin/google-chrome',
    args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'],
  })
  const errors = []
  const device = async () => {
    const context = await browser.newContext({
      baseURL: 'http://127.0.0.1:5478',
      viewport: { width: 390, height: 844 },
    })
    const page = await context.newPage()
    page.setDefaultTimeout(8000)
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('dialog', (dialog) => dialog.accept())
    return page
  }
  try {
    await run(device)
    assert.deepEqual(errors, [])
  } finally {
    await browser.close()
  }
}
export const button = (page, name) => page.getByRole('button', { name, exact: true })
export async function record(page) {
  await button(page, 'Grabar voz').first().click()
  await page.getByRole('button', { name: /Detener \(1s\)/ }).click()
  await page
    .locator('audio')
    .first()
    .evaluate((el) => el.play())
  await page.waitForFunction(() =>
    [...document.querySelectorAll('audio')].some((a) => a.currentTime > 0 && !a.error),
  )
}
