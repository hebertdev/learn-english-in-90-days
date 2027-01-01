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
  await button(page, 'Empezar práctica').waitFor()
  await page.getByText('Día 1 de 90', { exact: false }).waitFor()
  await layout()
  await page.evaluate(() => document.fonts.ready)
  if (process.env.CAPTURE) await page.screenshot({ path: 'docs/images/plan.png' })
  await page.goto('/day/0')
  await page.waitForURL('**/day/1')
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
  await layout()
  const translation = page.getByRole('textbox', { name: 'Escribe tu traducción en inglés' })
  await translation.fill('Today is January first and the city is quiet')
  const commaTip = page.getByText('En el modelo va «,» después de «January first».', { exact: true })
  assert.equal(await commaTip.count(), 0)
  assert.equal(await button(page, 'Revisar mi traducción').count(), 0)
  await page.getByText('Hoy es primero de enero y la ciudad está tranquila.', { exact: true }).click()
  assert.equal(await commaTip.count(), 0)
  await click('Voltear tarjeta')
  await commaTip.waitFor()
  const scoreBar = page.getByRole('progressbar', { name: 'Coincidencia con el modelo' })
  assert.equal(await scoreBar.getAttribute('aria-valuenow'), '96')
  await page.getByText('En el modelo va «.» después de «is quiet».', { exact: true }).waitFor()
  await page.getByText('Respuesta en inglés', { exact: true }).click()
  await commaTip.waitFor()
  await button(page, 'Repasar más tarde').waitFor()
  await button(page, 'Lo recordé').waitFor()
  await button(page, 'Volver a intentar').press('Enter')
  assert.equal(await translation.inputValue(), 'Today is January first and the city is quiet')
  await translation.fill('Today is January first, and the city is quiet.')
  await click('Grabar mi respuesta')
  await page.getByRole('button', { name: /Detener grabación \(1s\)/ }).click()
  await click('Voltear tarjeta')
  await page.getByText('Tu traducción escrita').waitFor()
  await page.getByText('Tu traducción coincide con el modelo.').waitFor()
  assert.equal(await scoreBar.getAttribute('aria-valuenow'), '100')
  await page.getByRole('group', { name: 'Tu respuesta grabada' }).locator('audio').waitFor()
  await click('Lo recordé')
  await page.getByText('Recordadas: 1/4', { exact: true }).waitFor()
  await click('Voltear tarjeta')
  await click('Repasar más tarde')
  await button(page, 'Solo por repasar (1)').waitFor()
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
  await page.getByRole('heading', { name: 'Tu grabación inicial · Día 1' }).waitFor()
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

  const aiPage = await device()
  await aiPage.addInitScript(() => {
    if (!localStorage.getItem('devenglish.api.gemini')) {
      localStorage.setItem('devenglish.api.gemini', 'mock-gemini-key')
    }
  })
  const requests = []
  const variant = "It's January first, and the city is calm today."
  await aiPage.route(/^https:\/\/generativelanguage\.googleapis\.com\/v1beta\/models\/[^:]+:generateContent$/, async (route) => {
    const headers = {
      'access-control-allow-origin': '*',
      'access-control-allow-headers': 'content-type, x-goog-api-key',
      'access-control-allow-methods': 'POST, OPTIONS',
    }
    if (route.request().method() === 'OPTIONS') return route.fulfill({ status: 204, headers })
    const [prompt, audio] = route.request().postDataJSON().contents[0].parts
    requests.push(audio ? 'audio' : 'translation')
    assert.ok(prompt.text.includes('Hoy es primero de enero y la ciudad está tranquila.'))
    if (audio) assert.ok(audio.inline_data.data.length > 0)
    else assert.ok(prompt.text.includes(variant))
    const result = audio
      ? {
          score: 87,
          heardText: variant,
          strengthsEs: 'La frase se entiende.',
          encouragementEs: '',
          pronunciationIssues: [{ word: 'calm', issueEs: 'La ele no suele sonar.', tipEs: 'Alarga la vocal.' }],
        }
      : { correct: true, feedbackEs: 'Calm también conserva el sentido de tranquila.', suggestedEn: '' }
    await route.fulfill({
      headers,
      json: { candidates: [{ content: { parts: [{ text: JSON.stringify(result) }] } }] },
    })
  })
  await aiPage.goto('/day/1/block/4')
  const aiTranslation = aiPage.getByRole('textbox', { name: 'Escribe tu traducción en inglés' })
  await aiTranslation.fill(variant)
  await button(aiPage, 'Grabar mi respuesta').click()
  await aiPage.getByRole('button', { name: /Detener grabación \(1s\)/ }).click()
  await button(aiPage, 'Voltear tarjeta').click()
  assert.deepEqual(requests, [])
  const localBar = aiPage.getByRole('progressbar', { name: 'Coincidencia con el modelo' })
  const localScore = await localBar.getAttribute('aria-valuenow')
  assert.ok(Number(localScore) < 100)
  await button(aiPage, 'Verificar traducción con IA').click()
  await aiPage.getByText('La IA considera válida tu traducción').waitFor()
  assert.equal(await localBar.getAttribute('aria-valuenow'), localScore)
  await button(aiPage, 'Analizar audio con IA').click()
  const audioBar = aiPage.getByRole('progressbar', { name: 'Claridad al hablar · estimación de IA' })
  await audioBar.waitFor()
  assert.equal(await audioBar.getAttribute('aria-valuenow'), '87')
  await aiPage.getByText('Alarga la vocal.', { exact: false }).waitFor()
  await aiPage.reload()
  await aiTranslation.waitFor()
  await aiPage.waitForFunction((answer) => document.querySelector('#flashcard-answer')?.value === answer, variant)
  await button(aiPage, 'Voltear tarjeta').click()
  await aiPage.getByText('La IA considera válida tu traducción').waitFor()
  await audioBar.waitFor()
  await aiPage.getByRole('group', { name: 'Tu respuesta grabada' }).locator('audio').waitFor()
  await button(aiPage, 'Volver a intentar').click()
  await aiTranslation.fill('Today is January first, and the city is quiet.')
  await button(aiPage, 'Voltear tarjeta').click()
  assert.equal(await aiPage.getByText('La IA considera válida tu traducción').count(), 0)
  await audioBar.waitFor()
  assert.deepEqual(requests, ['translation', 'audio'])

  await aiPage.route('https://generativelanguage.googleapis.com/v1beta/models?pageSize=1', async (route) => {
    const key = route.request().headers()['x-goog-api-key']
    await route.fulfill(
      key === 'invalid-mock-key' ? { status: 401, json: {} } : { json: { models: [] } },
    )
  })
  await aiPage.route('https://openrouter.ai/api/v1/key', (route) => route.fulfill({ json: { data: { label: 'Test' } } }))
  await button(aiPage, 'Tutor IA').click()
  const aiSettings = aiPage.getByRole('dialog', { name: 'Ajustes personales' })
  const gemini = aiSettings.getByRole('group', { name: 'Gemini', exact: true })
  const router = aiSettings.getByRole('group', { name: 'OpenRouter', exact: true })
  const geminiKey = gemini.getByLabel('Nueva clave de Gemini')
  await gemini.getByText('Clave guardada', { exact: true }).waitFor()
  await router.getByText('Sin conectar', { exact: true }).waitFor()
  assert.equal(await geminiKey.count(), 0)
  await gemini.getByRole('button', { name: 'Probar conexión', exact: true }).click()
  await gemini.getByText('Conexión verificada con Gemini.').waitFor()
  await gemini.getByRole('button', { name: 'Reemplazar clave' }).click()
  assert.equal(await geminiKey.inputValue(), '')
  await geminiKey.fill('invalid-mock-key')
  await gemini.getByRole('button', { name: 'Validar y reemplazar' }).click()
  await gemini.getByText('No se guardó la nueva clave.', { exact: false }).waitFor()
  assert.equal(await aiPage.evaluate(() => localStorage.getItem('devenglish.api.gemini')), 'mock-gemini-key')
  await geminiKey.fill('valid-mock-replacement')
  await gemini.getByRole('button', { name: 'Validar y reemplazar' }).click()
  await gemini.getByText('Clave reemplazada y conexión verificada.').waitFor()
  await router.getByRole('button', { name: 'Conectar OpenRouter' }).click()
  await router.getByLabel('Nueva clave de OpenRouter').fill('mock-openrouter-key')
  await router.getByRole('button', { name: 'Validar y guardar' }).click()
  await router.getByText('Clave guardada', { exact: true }).waitFor()
  await gemini.getByText('Clave guardada', { exact: true }).waitFor()
  assert.equal(await aiPage.evaluate(() => localStorage.getItem('devenglish.api.gemini')), 'valid-mock-replacement')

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
    'Plan, navegación, dos modalidades, voz, tarjetas con revisión local e IA, persistencia, 404, cinco anchos y PWA sin conexión: OK',
  )
})
