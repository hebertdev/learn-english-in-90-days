import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { button, check, record } from './browser.mjs'
await check(async (device) => {
  const page = await device()
  const click = (name) => button(page, name).click()
  const layout = async () => {
    for (const width of [320, 390, 768, 1024, 1350]) {
      await page.setViewportSize({ width, height: 900 })
      assert.equal(
        await page.evaluate(() => document.documentElement.scrollWidth),
        width,
        `${page.url()} desborda a ${width}`,
      )
    }
    assert.equal(await page.locator('h1').count(), 1)
  }
  await page.goto('/')
  await button(page, 'Empezar diagnóstico').waitFor()
  await layout()
  await page.evaluate(() => document.fonts.ready)
  if (process.env.CAPTURE) await page.screenshot({ path: 'docs/images/plan.png' })
  await page.goto('/day/2')
  await page.waitForURL('**/day/1')
  await page.locator('.study-guide summary').click()
  await page.locator('.example [lang=en]').waitFor()
  await layout()
  await page.setViewportSize({ width: 390, height: 844 })
  if (process.env.CAPTURE) await page.screenshot({ path: 'docs/images/leccion.png' })
  await click('Ver traducción')
  await click('Completar y continuar')
  await record(page)
  await click('Completar y continuar')
  await page.locator('textarea').first().fill('Today I want to practice.')
  await click('Completar y continuar')
  await page.waitForURL('**/block/4')
  await click('Completar y continuar')
  await page.waitForURL('**/')
  await page.goto('/day/2')
  await page.locator('.lesson').waitFor()
  assert.match(page.url(), /day\/2$/)
  await click('Solo 25 min')
  for (let i = 0; i < 3; i++) {
    await page.getByText('Sesión corta', { exact: false }).first().waitFor()
    await click('Completar y continuar')
  }
  await page.waitForURL('**/')
  await page.goto('/day/1/block/3')
  assert.equal(await page.locator('textarea').first().inputValue(), 'Today I want to practice.')
  await page.goto('/day/3')
  await page.locator('.lesson').waitFor()
  assert.match(page.url(), /day\/3$/)
  await page.goto('/voice')
  await page.locator('h1').waitFor()
  await layout()
  // Reuse the test recording with a saved evaluation, without contacting any AI provider.
  await page.evaluate(
    () =>
      new Promise((resolve, reject) => {
        const request = indexedDB.open('DevEnglish90DB')
        request.onerror = () => reject(request.error)
        request.onsuccess = () => {
          const db = request.result
          const tx = db.transaction('audioRecordings', 'readwrite')
          const store = tx.objectStore('audioRecordings')
          const source = store.getAll()
          source.onsuccess = () =>
            store.put({
              ...source.result[0],
              id: 'day-1-speaking',
              kind: 'speaking',
              phraseIndex: -1,
              label: 'My goals',
              feedback: {
                model: 'test',
                speech: {
                  score: 82,
                  transcript: 'I happy today.',
                  pronunciationNotesEs: 'Buen ritmo.',
                  grammarCorrections: [
                    { original: 'I happy', corrected: 'I am happy', reasonEs: 'Falta el verbo am.' },
                  ],
                  naturalUpgrade: 'I feel happy today.',
                  naturalUpgradeEs: 'Hoy me siento feliz.',
                  nextTipEs: 'Practica las pausas.',
                },
              },
            })
          tx.oncomplete = () => {
            db.close()
            resolve()
          }
          tx.onabort = () => reject(tx.error)
        }
      }),
  )
  await page.reload()
  await page.getByText('Ver análisis guardado').click()
  await page.getByText('82/100').waitFor()
  await page.getByText('Falta el verbo am.').waitFor()
  await page.getByText('I feel happy today.').waitFor()
  await button(page, 'Escuchar versión natural').waitFor()
  await page.getByTitle('Ver traducción al español').click()
  await page.getByText('Hoy me siento feliz.').waitFor()
  await layout()
  await page.goto('/day/1/block/3')
  await page.getByText('I feel happy today.').waitFor()
  await page.goto('/day/1/block/5')
  await page.getByText('Ruta no encontrada').waitFor()
  await page.evaluate(async () => {
    await navigator.serviceWorker.ready
    const name = (await caches.keys()).find((key) => key.startsWith('devenglish-90-'))
    if (!name) throw Error('No se creó la caché de la aplicación.')
    const cache = await caches.open(name)
    const saved = await cache.match('/index.html')
    if (!saved) throw Error('Falta la página para abrir sin conexión.')
    const html = (await saved.text()).replace('</head>', '<meta name="cached-document"></head>')
    await cache.put('/index.html', new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } }))
  })
  const cachedDocument = page.locator('meta[name="cached-document"]')
  await page.reload()
  await page.getByText('Ruta no encontrada').waitFor()
  assert.equal(await cachedDocument.count(), 0, 'La recarga con conexión debe abrir el HTML publicado.')
  await page.context().setOffline(true)
  await page.goto('/day/1/block/2')
  await button(page, 'Regrabar').first().waitFor()
  assert.equal(await cachedDocument.count(), 1, 'Sin conexión debe abrir el HTML guardado.')
  await page.context().setOffline(false)
  await click('Ajustes')
  const [download] = await Promise.all([page.waitForEvent('download'), click('Exportar')])
  const buffer = await readFile(await download.path())
  const backup = JSON.parse(buffer.toString())
  assert.equal(backup.dayProgress.length, 2)
  assert(!('recordings' in backup))
  const input = page.locator('input[type=file]')
  const file = { name: 'test.json', mimeType: 'application/json', buffer }
  backup.dayProgress.push(backup.dayProgress[0])
  await input.setInputFiles({ ...file, buffer: Buffer.from(JSON.stringify(backup)) })
  await page.getByText(/registros duplicados/).waitFor()
  await Promise.all([page.waitForNavigation(), input.setInputFiles(file)])
  await button(page, 'Regrabar').first().waitFor()
  const blocked = await device()
  await blocked.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('Access denied', 'SecurityError')
      },
    })
  })
  await blocked.goto('/')
  await blocked.getByText('No se pudo abrir tu plan').waitFor()
  console.log(
    'Plan, navegación, dos modalidades, voz, persistencia, 404, cinco anchos y actualización de la PWA con respaldo sin conexión: OK',
  )
})
