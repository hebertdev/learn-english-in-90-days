import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
import { randomBytes } from 'node:crypto'
import { api, ApiError, verifyCloudConnection } from '../src/services/api.ts'
import { availableModels, saveKey } from '../src/services/browserKeys.ts'
import {
  buildPairingUrl,
  generateSyncSecret,
  isCloudConfigured,
  parsePairingHash,
  saveCloudConfig,
} from '../src/services/cloudConfig.ts'
import { configuration } from '../src/services/models.ts'
import { grade, rubric, frequentErrors } from '../src/services/rubric.ts'

const random = () => randomBytes(32).toString('hex')
const store = new Map()
globalThis.localStorage = {
  getItem: (k) => (store.has(k) ? store.get(k) : null),
  setItem: (k, v) => store.set(k, String(v)),
  removeItem: (k) => store.delete(k),
  clear: () => store.clear(),
}
globalThis.window = {
  dispatchEvent() {},
  addEventListener() {},
  removeEventListener() {},
}

const syncSecret = random()
const scriptUrl = 'https://script.google.com/macros/s/TEST/exec'

test('selección de modelos, voz y texto independientes; sin cobros automáticos', async (t) => {
  store.clear()
  const geminiKey = random()
  const routerKey = random()
  saveKey('gemini', geminiKey)
  saveKey('openrouter', routerKey)
  const available = availableModels()
  const { voice, text } = configuration(available)
  assert.equal(voice, 'gemini-3.5-flash-lite')
  assert.equal(text, 'google/gemma-4-26b-a4b-it:free')
  assert.equal(configuration(available, '', 'openrouter/free').voice, '')
  await assert.rejects(() => api('ai', { model: 'gpt-4o-mini', prompt: 'Prueba' }), ApiError)
  await assert.rejects(
    () => api('ai', { model: text, prompt: 'Prueba', audio: 'YQ==', mime: 'audio/webm' }),
    ApiError,
  )
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    const body = JSON.parse(init.body)
    if (url.includes('googleapis')) {
      assert.equal(init.headers['x-goog-api-key'], geminiKey)
      assert.equal(body.contents[0].parts[1].inline_data.mime_type, 'audio/webm')
      return Response.json({ candidates: [{ content: { parts: [{ text: '{"ok":true}' }] } }] })
    }
    assert.equal(init.headers.Authorization, `Bearer ${routerKey}`)
    assert.equal(body.provider.max_price.prompt, 0)
    return Response.json({
      model: 'google/gemma-4-26b-a4b-it:free',
      provider: 'Test',
      choices: [{ message: { content: '{"ok":true}' } }],
    })
  })
  assert.deepEqual(await api('ai', { model: voice, prompt: 'Prueba', audio: 'YQ==', mime: 'audio/webm' }), {
    ok: true,
    _verifiedBy: `Google · ${voice}`,
  })
  assert.deepEqual(await api('ai', { model: 'openrouter/free', prompt: 'Prueba' }), {
    ok: true,
    _verifiedBy: `OpenRouter · ${text} · Test`,
  })
})

test('OpenRouter: eventos, errores dentro de HTTP 200 y diagnóstico de clave sin regenerar', async (t) => {
  store.clear()
  const key = random()
  saveKey('openrouter', key)
  const send = () => api('ai', { model: 'openrouter/free', prompt: 'JSON de prueba' })
  let calls = 0,
    checks = 0,
    credential = 200,
    status = 200
  const event = (value) => `data: ${JSON.stringify(value)}\r\n\r\n`
  let body =
    ': OPENROUTER PROCESSING\r\n\r\n' +
    event({
      model: 'google/gemma-4-31b-it:free',
      provider: 'Demo',
      choices: [{ delta: { content: '{"ok":' } }],
    }) +
    event({ choices: [{ delta: { content: 'true}' }, finish_reason: 'stop' }] }) +
    'data: [DONE]\r\n\r\n'
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    assert.equal(init.headers.Authorization, `Bearer ${key}`)
    if (url.endsWith('/key')) {
      checks++
      return Response.json({ data: { label: 'privado' } }, { status: credential })
    }
    calls++
    assert.equal(JSON.parse(init.body).stream, true)
    return new Response(body, { status })
  })
  assert.deepEqual(await send(), {
    ok: true,
    _verifiedBy: 'OpenRouter · google/gemma-4-31b-it:free · Demo',
  })
  body = event({ error: { metadata: { error_type: 'rate_limit_exceeded' } } })
  await assert.rejects(send, (e) => e instanceof ApiError && e.status === 429)
  body = '<html>privado</html>'
  await assert.rejects(send, (e) => /clave es válida.*HTML/.test(e.message) && !e.message.includes('privado'))
  credential = 401
  body = ''
  await assert.rejects(send, /Clave no válida/)
  status = 401
  await assert.rejects(send, (e) => e instanceof ApiError && e.status === 422)
  assert.equal(calls, 5)
  assert.equal(checks, 2)
})

test('OpenAI: formato estricto y modelo real; errores de proveedor distinguibles', async (t) => {
  store.clear()
  const key = random()
  saveKey('openai', key)
  let status = 200
  let kind = 'written'
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    if (status !== 200) return new Response('temporarily unavailable', { status })
    const body = JSON.parse(init.body)
    assert.equal(url, 'https://api.openai.com/v1/chat/completions')
    assert.equal(body.response_format.type, 'json_schema')
    assert(body.response_format.json_schema.strict)
    const schema = body.response_format.json_schema.schema
    if (kind === 'grammar') {
      assert.deepEqual(schema.required, ['correct', 'feedbackEs'])
      assert.deepEqual(schema.properties.correct, { type: 'boolean' })
    } else {
      assert(schema.properties.personalizationFeedback)
    }
    return Response.json({
      model: 'gpt-4o-mini-2024-07-18',
      choices: [{ message: { content: '{"_verifiedBy":"fake","ok":true}' } }],
    })
  })
  const send = () => api('ai', { kind, prompt: 'Test', model: 'gpt-4o-mini' })
  assert.equal((await send())._verifiedBy, 'OpenAI · gpt-4o-mini-2024-07-18')
  kind = 'grammar'
  assert.equal((await send()).ok, true)
  for (status of [429, 503, 402])
    await assert.rejects(send, (e) => e instanceof ApiError && e.status === status)
})

test('validar claves sin generar contenido ni devolver información de la cuenta', async (t) => {
  store.clear()
  const candidate = random()
  const validate = (model) => api('verifyKey', { model, candidate })
  let status = 200
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    assert(!init.body)
    assert(!url.includes(candidate))
    if (status !== 200)
      return Response.json({ error: { details: [{ reason: 'API_KEY_INVALID' }] } }, { status })
    if (url.includes('googleapis')) {
      assert.equal(init.headers['x-goog-api-key'], candidate)
      return Response.json({ models: [] })
    }
    assert.equal(init.headers.Authorization, `Bearer ${candidate}`)
    return Response.json({ data: url.endsWith('/key') ? { label: 'private' } : [] })
  })
  for (const model of ['gemini-3.5-flash-lite', 'openrouter/free', 'gpt-4o-mini'])
    assert.deepEqual(await validate(model), { ok: true })
  status = 400
  await assert.rejects(() => validate('gemini-3.5-flash-lite'), /no válida/)
  status = 401
  await assert.rejects(
    () => validate('gpt-4o-mini'),
    (e) => e instanceof ApiError && e.status === 422,
  )
  status = 429
  await assert.rejects(
    () => validate('openrouter/free'),
    (e) => e instanceof ApiError && e.status === 429,
  )
})

test('rúbrica: límites, contradicciones y categorías únicas', () => {
  const sample = {
    points: [35, 30, 15, 10, 10],
    contradiction: true,
    errors: ['Negación', 'Negación'],
    tipEs: 'Lee de nuevo.',
  }
  const result = rubric.parse(sample)
  assert.equal(result.score, 59)
  assert.deepEqual(result.errors, ['Negación', 'Comprensión'])
  for (const [score, label] of [
    [59, 'Incorrecto'],
    [60, 'Por mejorar'],
    [84, 'Por mejorar'],
    [85, 'Correcto'],
    [94, 'Correcto'],
    [95, 'Excelente'],
  ])
    assert.equal(grade({ rubric: { score } }), label)
  assert.equal(rubric.safeParse({ ...sample, points: [36, 30, 15, 10, 10] }).success, false)
  assert.deepEqual(frequentErrors([{ errorCounts: { Negación: 1 } }, { errorCounts: { Negación: 2 } }]), [
    ['Negación', 3],
  ])
})

// Simula solo los servicios externos de Apps Script; ejecuta el mismo doPost del despliegue.
function googleMock() {
  const files = new Map(),
    sheets = new Map()
  function sheet() {
    const rows = []
    return {
      getLastRow: () => rows.length,
      getMaxRows: () => 1000,
      clearContents: () => {
        rows.length = 0
      },
      getRange(r, c, n = 1, m = 1) {
        const getValues = () =>
          Array.from({ length: n }, (_, i) =>
            Array.from({ length: m }, (_, j) => rows[r + i - 1]?.[c + j - 1] ?? ''),
          )
        return {
          getValues,
          getValue: () => getValues()[0][0],
          setValues(matrix) {
            matrix.forEach((line, i) =>
              line.forEach((v, j) => {
                ;(rows[r + i - 1] ??= [])[c + j - 1] = v
              }),
            )
          },
          clearContent() {
            rows.splice(r - 1, n)
          },
        }
      },
    }
  }
  const props = { SYNC_SECRET: syncSecret, SHEET_ID: 'sheet', FOLDER_ID: 'folder' }
  const doPost = runInNewContext(readFileSync('google/Code.gs', 'utf8') + '\ndoPost', {
    PropertiesService: { getScriptProperties: () => ({ getProperty: (k) => props[k] }) },
    ContentService: { createTextOutput: (s) => ({ setMimeType: () => s }), MimeType: { JSON: 'json' } },
    LockService: { getScriptLock: () => ({ waitLock() {}, hasLock: () => true, releaseLock() {} }) },
    SpreadsheetApp: {
      openById: () => ({
        getSheetByName: (k) => sheets.get(k),
        insertSheet: (k) => {
          sheets.set(k, sheet())
          return sheets.get(k)
        },
      }),
      flush() {},
    },
    DriveApp: {
      getFolderById: () => ({
        getName: () => 'Audios',
        createFile: (f) => files.set(f.name, f),
        getFilesByName: (k) => ({
          hasNext: () => files.has(k),
          next: () => ({ getBlob: () => files.get(k) }),
        }),
      }),
    },
    Utilities: {
      getUuid: random,
      Charset: { UTF_8: 'utf8' },
      base64Encode: (data) => Buffer.from(data).toString('base64'),
      base64Decode: (s) => Buffer.from(s, 'base64'),
      newBlob: (data, _, name) => ({ name, getBytes: () => data, getDataAsString: () => data.toString() }),
    },
  })
  const call = (body) => JSON.parse(doPost({ postData: { contents: body } }))
  call.sheets = sheets
  return call
}

test('Verificación sin guardar credenciales ni modificar la hoja', async (t) => {
  store.clear()
  const google = googleMock()
  t.mock.method(globalThis, 'fetch', async (_, init) => Response.json(google(init.body)))
  await assert.rejects(verifyCloudConnection(scriptUrl, random()), /secreto no coincide/)
  await verifyCloudConnection(scriptUrl, syncSecret)
  assert.equal(google.sheets.size, 0)
  assert.equal(isCloudConfigured(), false)
})

test('Apps Script directo desde el navegador: text/plain, hoja de progreso, Drive y conflictos', async (t) => {
  store.clear()
  const google = googleMock()
  assert.equal(google('{}').ok, false)
  assert.equal(isCloudConfigured(), false)
  saveCloudConfig(scriptUrl, syncSecret)
  assert.equal(isCloudConfigured(), true)
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    assert.equal(url, scriptUrl)
    assert.equal(init.headers['Content-Type'], 'text/plain;charset=utf-8')
    return Response.json(google(init.body))
  })
  const sync = (payload) => api('sync', { payload })
  const name = 'day-0-speaking-1234-0'
  assert((await sync({ op: 'upload', revision: '', name, data: 'YQ==' })).ok)
  await assert.rejects(sync({ op: 'upload', revision: '', name, data: 'Yg==' }), /mismo nombre/)
  await assert.rejects(
    sync({ op: 'download', revision: '', name: 'day-1-speaking-1234-0' }),
    /Falta un audio/,
  )
  const snapshot = {
    app: 'DevEnglish 90',
    dayProgress: [
      {
        dayId: 1,
        mode: 'normal',
        updatedAt: 100,
        blocksCompleted: { block1: true },
        comprehensionAnswers: { q1: 'Hi' },
        feedback: { '1:q1': { id: 'q1', source: 'Hi', rubric: { score: 90 } } },
        errorCounts: { Puntuación: 1 },
      },
    ],
    recordings: [],
    text: 'á'.repeat(70000),
  }
  const { revision } = await sync({ op: 'write', revision: '', snapshot })
  assert(revision)
  assert.deepEqual(google.sheets.get('DevEnglish IA').getRange(2, 1, 1, 4).getValues()[0], [
    1,
    1,
    90,
    'Puntuación: 1',
  ])
  assert((await sync({ op: 'write', revision: '', snapshot })).conflict)
  assert.deepEqual((await sync({ op: 'read' })).snapshot, snapshot)
  assert.equal((await sync({ op: 'download', revision, name })).data, 'YQ==')
})

test('vinculación de dispositivos: generar secreto, construir enlace #sync y validar hash', () => {
  store.clear()
  const generated = generateSyncSecret()
  assert.match(generated, /^[0-9a-f]{64}$/)
  saveCloudConfig(scriptUrl, generated)
  const link = buildPairingUrl('https://english.hebertdev.com')
  assert(link.startsWith('https://english.hebertdev.com/#sync='))
  const parsed = parsePairingHash(new URL(link).hash)
  assert.deepEqual(parsed, { url: scriptUrl, secret: generated })
  assert.equal(parsePairingHash('#sync=invalid'), null)
  assert.equal(parsePairingHash('#other=123'), null)
})

test('Cambiar la conexión olvida la revisión y desactiva la copia automática', () => {
  store.clear()
  saveCloudConfig(scriptUrl, syncSecret)
  localStorage.setItem('devenglish-cloud', 'previous')
  localStorage.setItem('autoSync', 'on')
  saveCloudConfig(scriptUrl.replace('TEST', 'OTHER'), random())
  assert.equal(localStorage.getItem('devenglish-cloud'), null)
  assert.equal(localStorage.getItem('autoSync'), null)
})
