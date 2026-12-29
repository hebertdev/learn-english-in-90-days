import assert from 'node:assert/strict'
import { button, check, record } from './browser.mjs'
import { randomBytes } from 'node:crypto'
const url = 'https://script.google.com/macros/s/TEST/exec',
  secret = randomBytes(32).toString('hex')
let revision = '',
  snapshot,
  corrupt = false
const audio = new Map()
await check(async (device) => {
  const verification = Promise.withResolvers()
  const upload = Promise.withResolvers()
  const download = Promise.withResolvers()
  let readGate
  let writeGate
  const progress = (page) => page.getByRole('dialog', { name: 'Sincronizando tus datos' })
  const prepare = async (page) => {
    await page.route(url, async (route) => {
      const body = route.request().postDataJSON()
      if (body.payload.checkOnly) {
        assert.deepEqual(body.payload, { op: 'read', checkOnly: true })
        await verification.promise
        if (body.secret !== secret) return route.fulfill({ json: { ok: false, reason: 'auth' } })
      }
      assert.equal(body.secret, secret)
      const p = body.payload
      const send = (data) => route.fulfill({ json: { ok: true, ...data } })
      if (p.op === 'read' && readGate) await readGate.promise
      if (p.op === 'read') return send({ revision, snapshot: p.revision === revision ? undefined : snapshot })
      if (revision !== p.revision) return send({ conflict: true })
      if (p.op === 'upload') {
        await upload.promise
        audio.set(p.name, p.data)
      }
      if (p.op === 'download') {
        await download.promise
        return send({ data: corrupt ? 'YQ==' : audio.get(p.name) })
      }
      if (p.op === 'write') {
        if (writeGate) await writeGate.promise
        snapshot = p.snapshot
        revision = String(Number(revision) + 1)
      }
      return send({ revision })
    })
  }
  const open = (page) => page.locator('.sync-btn').click()
  const sync = (page) => button(page.locator('dialog.options'), 'Sincronizar ahora').click()
  const status = (page, pattern) => page.locator('.sync-status').filter({ hasText: pattern }).waitFor()
  const a = await device(),
    b = await device()
  await prepare(a)
  await prepare(b)
  await a.goto('/day/1/block/2')
  await record(a)
  await button(a, 'Completar y continuar').click()
  await open(a)
  await a.getByLabel('URL de Apps Script').fill(url)
  await a.getByLabel('Secreto (SYNC_SECRET)').fill('test')
  await button(a, 'Guardar conexión').click()
  await a.getByText(/al menos 32/).waitFor()
  await a.getByLabel('Secreto (SYNC_SECRET)').fill(secret)
  await button(a, 'Guardar conexión').click()
  await button(a, 'Verificando…').waitFor()
  assert.equal(await a.evaluate(() => localStorage.getItem('devenglish.cloud.url')), null)
  verification.resolve()
  await a.getByText(/Conexión verificada y guardada/).waitFor()
  assert.equal(revision, '')
  assert.equal(audio.size, 0)
  await a.getByLabel('Secreto (SYNC_SECRET)').fill('x'.repeat(64))
  await button(a, 'Guardar conexión').click()
  await a.getByText(/secreto no coincide/).waitFor()
  assert.equal(await a.evaluate(() => localStorage.getItem('devenglish.cloud.secret')), secret)
  await a.getByLabel('Secreto (SYNC_SECRET)').fill(secret)
  await sync(a)
  await progress(a).getByText('Subiendo audio 1/1').waitFor()
  await a.keyboard.press('Escape')
  await a.mouse.click(8, 8)
  assert(await progress(a).evaluate((dialog) => dialog.matches(':modal')))
  upload.resolve()
  await progress(a).waitFor({ state: 'hidden' })
  await status(a, /Sincronizado/)
  assert.equal(revision, '1')
  assert.equal(audio.size, 1)
  assert(!JSON.stringify(snapshot).includes(secret))
  await sync(a)
  await status(a, /Sincronizado/)
  assert.equal(revision, '1')
  const hash = Buffer.from(JSON.stringify({ u: url, s: secret })).toString('base64url')
  corrupt = true
  await b.goto('/#sync=' + hash)
  await progress(b).getByText('Descargando audio 1/1').waitFor()
  await b.locator('.plan').waitFor()
  assert.match(await progress(b).evaluate((el) => getComputedStyle(el, '::backdrop').backdropFilter), /blur/)
  assert.equal(await b.evaluate(() => getComputedStyle(document.documentElement).overflow), 'hidden')
  download.resolve()
  await progress(b).waitFor({ state: 'hidden' })
  await open(b)
  await status(b, /incompleta/)
  assert(!b.url().includes('#sync='))
  corrupt = false
  await Promise.all([b.waitForNavigation(), sync(b)])
  await b.goto('/day/1/block/2')
  await button(b, 'Regrabar').first().waitFor()
  await b.context().setOffline(true)
  await open(b)
  await sync(b)
  await status(b, /Sin conexión/)
  await b.context().setOffline(false)
  await b.keyboard.press('Escape')
  await button(b, 'Cambiar tema').click()
  await a.keyboard.press('Escape')
  await button(a, 'Cambiar tema').click()
  await open(a)
  await sync(a)
  await status(a, /Sincronizado/)
  assert.equal(revision, '2')
  await open(b)
  await sync(b)
  await status(b, /ambos dispositivos/)
  await b.getByText('Resolver diferencias entre dispositivos').click()
  await Promise.all([b.waitForNavigation(), button(b, 'Conservar Google').click()])
  await b.clock.install()
  await open(b)
  await b.getByText(/cada 2 minutos/).waitFor()
  await b.getByLabel('Sincronización automática').check()
  await status(b, /Sincronizado/)
  await b.keyboard.press('Escape')
  await button(b, 'Cambiar tema').click()
  await b.clock.fastForward(60_000)
  assert.equal(revision, '2')
  await b.clock.fastForward(60_000)
  await open(b)
  await status(b, /Sincronizado/)
  assert.equal(revision, '3')
  readGate = Promise.withResolvers()
  await b.goto('/day/1/block/3')
  await progress(b).getByText('Consultando la copia de Google…').waitFor()
  readGate.resolve()
  const answer = b.locator('textarea').first()
  writeGate = Promise.withResolvers()
  await answer.fill('I practice on my phone.')
  await b.locator('.sync-btn[title*="Cambios locales"]').waitFor()
  await b.clock.fastForward(120_000)
  await b.locator('.sync-btn[title*="Guardando tu progreso"]').waitFor()
  assert.equal(await progress(b).count(), 0)
  assert(await answer.evaluate((field) => document.activeElement === field))
  await answer.press('End')
  const nextWrite = b.waitForRequest(
    (request) => request.url() === url && request.postData()?.includes('Every day.'),
  )
  await answer.pressSequentially(' Every day.')
  writeGate.resolve()
  await b.locator('.sync-btn[title*="Cambios locales"]').waitFor()
  await b.clock.fastForward(120_000)
  await nextWrite
  await b.locator('.sync-btn.connected').waitFor()
  assert.equal(await answer.inputValue(), 'I practice on my phone. Every day.')

  // The other device has automatic uploads off. Opening it still retrieves the latest copy.
  readGate = Promise.withResolvers()
  await a.goto('/day/1/block/3')
  await progress(a).waitFor()
  readGate.resolve()
  await a.locator('textarea').first().waitFor()
  assert.equal(await a.locator('textarea').first().inputValue(), 'I practice on my phone. Every day.')
  readGate = Promise.withResolvers()
  await button(a, 'Sincronizar ahora').click()
  await progress(a).waitFor()
  readGate.resolve()
  await progress(a).waitFor({ state: 'hidden' })
  revision = String(Number(revision) + 1)
  await b.clock.fastForward(120_000)
  await b.locator('.sync-btn.updated').waitFor()
  assert.equal(await progress(b).count(), 0)
  assert.equal(await answer.inputValue(), 'I practice on my phone. Every day.')
  await b.evaluate(async () => {
    for (const provider of ['gemini', 'openrouter', 'openai'])
      localStorage.setItem(`devenglish.api.${provider}`, 'test-credential')
    localStorage.setItem('devenglish.openaiBackup', 'true')
    localStorage.setItem('unrelated', 'keep')
    await new Promise((resolve, reject) => {
      const request = indexedDB.open('DevEnglish90DB')
      request.onsuccess = () => {
        const db = request.result
        const tx = db.transaction('appSettings', 'readwrite')
        tx.objectStore('appSettings').put({ key: 'geminiApiKey', value: 'test-legacy' })
        tx.oncomplete = () => {
          db.close()
          resolve()
        }
        tx.onabort = () => reject(tx.error)
      }
      request.onerror = () => reject(request.error)
    })
  })
  const logout = button(b, 'Cerrar sesión')
  await logout.click()
  const reset = b.getByLabel('Eliminar también mi progreso de este navegador')
  assert.equal(await reset.isChecked(), false)
  await reset.check()
  await b.getByText(/Perderás los cambios sin sincronizar/).waitFor()
  await button(b, 'Cancelar').click()
  assert.equal(await b.evaluate(() => localStorage.getItem('devenglish.cloud.secret')), secret)
  const otherTab = await b.context().newPage()
  await prepare(otherTab)
  await otherTab.goto('/')
  await open(otherTab)
  await otherTab.getByLabel('Secreto (SYNC_SECRET)').waitFor()
  await logout.click()
  await button(b.locator('dialog.sign-out'), 'Cerrar sesión').click()
  await b.getByText('Sesión cerrada.').waitFor()
  await otherTab.getByText('Sesión cerrada.').waitFor()
  assert.equal(await otherTab.locator('dialog.options').count(), 0)
  assert.deepEqual(
    await b.evaluate(() =>
      Object.keys(localStorage).filter(
        (k) => k.startsWith('devenglish.') || ['autoSync', 'devenglish-cloud'].includes(k),
      ),
    ),
    [],
  )
  assert.equal(await b.evaluate(() => localStorage.getItem('unrelated')), 'keep')
  await b.reload()
  assert.equal(await answer.inputValue(), 'I practice on my phone. Every day.')
  assert.equal(await logout.count(), 0)
  await b.goto('/day/1/block/2')
  await button(b, 'Regrabar').first().waitFor()
  const beforeReset = revision
  await b.evaluate(() => localStorage.setItem('devenglish.api.gemini', 'test-credential'))
  await b.reload()
  for (const tab of [b, otherTab]) {
    await tab.evaluate(() => sessionStorage.setItem('devenglish.writtenDraft.4', '{}'))
  }
  await logout.click()
  await reset.check()
  await Promise.all([
    b.waitForNavigation(),
    otherTab.waitForNavigation(),
    button(b, 'Cerrar sesión y borrar').click(),
  ])
  for (const tab of [b, otherTab]) {
    await button(tab, 'Empezar diagnóstico').waitFor()
    assert.equal(await tab.evaluate(() => sessionStorage.getItem('devenglish.writtenDraft.4')), null)
  }
  assert.equal(await logout.count(), 0)
  assert.equal(await b.evaluate(() => localStorage.getItem('unrelated')), 'keep')
  assert.equal(
    await b.evaluate(
      () =>
        new Promise((resolve, reject) => {
          const request = indexedDB.open('DevEnglish90DB')
          request.onerror = () => reject(request.error)
          request.onsuccess = () => {
            const db = request.result
            const tx = db.transaction([...db.objectStoreNames])
            let total = 0
            for (const name of db.objectStoreNames) {
              const count = tx.objectStore(name).count()
              count.onsuccess = () => {
                total += count.result
              }
            }
            tx.oncomplete = () => {
              db.close()
              resolve(total)
            }
            tx.onabort = () => reject(tx.error)
          }
        }),
    ),
    0,
  )
  assert.equal(revision, beforeReset)
  assert.equal(await a.evaluate(() => localStorage.getItem('devenglish.cloud.secret')), secret)
  console.log('Dos dispositivos, inicio, voz, conflicto, restauración y escritura en segundo plano: OK')
})
