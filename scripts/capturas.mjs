import { button, check } from './browser.mjs'

// Perfiles desechables sin cuentas, micrófono real ni datos de estudiantes.
await check(async (device) => {
  const page = await device()
  const capture = async (name) => {
    await page.evaluate(() => document.fonts.ready)
    await page.screenshot({ path: `docs/images/${name}.png`, animations: 'disabled' })
  }
  await page.goto('/day/1/block/2')
  await button(page, 'Mostrar traducciones').click()
  await button(page, 'Grabar voz')
    .first()
    .evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }))
  await capture('repeticion')

  await button(page, 'Cambiar tema').click()
  await page.goto('/day/1/block/4')
  await page
    .getByRole('textbox', { name: 'Escribe tu traducción en inglés' })
    .fill('Today is January first and the city is quiet')
  await button(page, 'Voltear tarjeta').click()
  await page.getByRole('progressbar', { name: 'Coincidencia con el modelo' }).waitFor()
  await page.evaluate(() => document.fonts.ready)
  await page.getByText('Respuesta en inglés', { exact: true }).evaluate((el) => {
    window.scrollBy({ top: el.getBoundingClientRect().top - 80, behavior: 'instant' })
  })
  await capture('repaso')
})
