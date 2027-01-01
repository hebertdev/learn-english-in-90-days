import { browserKey, type Provider } from './browserKeys.ts'
import { readCloudConfig, validateCloudConfig } from './cloudConfig.ts'
import { models } from './models.ts'
import { readRouterReply, routerErrorStatus } from './openrouter.ts'
import { responseFormat } from './structured.ts'

export class ApiError extends Error {
  status: number
  constructor(message: string, status: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

async function verifyProviderKey(provider: Provider, key: string, timeout = 12000) {
  if (!/^[\x21-\x7e]{12,512}$/.test(key)) throw new ApiError('Clave de API no válida.', 400)
  const urls: Record<Provider, string> = {
    gemini: 'https://generativelanguage.googleapis.com/v1beta/models?pageSize=1',
    openrouter: 'https://openrouter.ai/api/v1/key',
    openai: 'https://api.openai.com/v1/models',
  }
  const response = await fetch(urls[provider], {
    headers: provider === 'gemini' ? { 'x-goog-api-key': key } : { Authorization: `Bearer ${key}` },
    signal: AbortSignal.timeout(timeout),
  })
  const body = (await response.json().catch(() => null)) as {
    models?: unknown
    data?: unknown
    error?: { details?: { reason?: string }[] }
  } | null
  if (
    response.status === 401 ||
    (provider === 'gemini' && body?.error?.details?.some((d) => d.reason === 'API_KEY_INVALID'))
  )
    throw new ApiError(
      'Clave no válida. Comprueba que la copiaste completa y elegiste el proveedor correcto.',
      422,
    )
  if (response.status === 403)
    throw new ApiError('Acceso denegado. Revisa los permisos y restricciones de la clave.', 422)
  if (response.status === 429)
    throw new ApiError('Límite de solicitudes alcanzado. Vuelve a validar más tarde.', 429)
  const valid =
    provider === 'gemini'
      ? Array.isArray(body?.models)
      : provider === 'openai'
        ? Array.isArray(body?.data)
        : !!body?.data && typeof body.data === 'object' && 'label' in body.data
  if (!response.ok || !valid)
    throw new ApiError(`No se pudo validar la clave (${response.status}). Inténtalo de nuevo.`, 502)
  return { ok: true }
}

async function callAi(fields: Record<string, unknown>, key: string) {
  const model = models.find((m) => m.id === fields.model)
  if (!model || !key) throw new ApiError('Modelo no disponible. Revisa tu configuración.', 400)
  const { prompt, audio, mime, kind } = fields
  if (typeof prompt !== 'string' || !prompt || prompt.length > 50000)
    throw new ApiError('Texto vacío o demasiado largo.', 400)
  if (
    audio !== undefined &&
    (!model.audio ||
      typeof audio !== 'string' ||
      !audio ||
      !['audio/webm', 'audio/ogg', 'audio/wav', 'audio/mpeg', 'audio/aac'].includes(String(mime)))
  ) {
    throw new ApiError('Este modelo o formato no admite el audio.', 400)
  }
  const gemini = model.provider === 'gemini'
  const router = model.provider === 'openrouter'
  const url = gemini
    ? `https://generativelanguage.googleapis.com/v1beta/models/${model.id}:generateContent`
    : router
      ? 'https://openrouter.ai/api/v1/chat/completions'
      : 'https://api.openai.com/v1/chat/completions'
  const content = audio
    ? [
        { type: 'text', text: prompt },
        { type: 'input_audio', input_audio: { data: audio, format: mime === 'audio/mpeg' ? 'mp3' : 'wav' } },
      ]
    : prompt
  const result = await fetch(url, {
    method: 'POST',
    signal: AbortSignal.timeout(45000),
    headers: {
      'Content-Type': 'application/json',
      ...(router ? { Accept: 'text/event-stream' } : {}),
      ...(gemini ? { 'x-goog-api-key': key } : { Authorization: `Bearer ${key}` }),
    },
    body: JSON.stringify(
      gemini
        ? {
            contents: [
              {
                role: 'user',
                parts: [
                  { text: prompt },
                  ...(audio ? [{ inline_data: { mime_type: mime, data: audio } }] : []),
                ],
              },
            ],
            generationConfig: { responseMimeType: 'application/json' },
          }
        : {
            model: model.id,
            messages: [{ role: 'user', content }],
            ...(!router && !model.audio ? { response_format: responseFormat(kind) } : {}),
            ...(!router && model.audio ? { modalities: ['text'] } : {}),
            ...(router ? { stream: true, provider: { max_price: { prompt: 0, completion: 0 } } } : {}),
            ...(model.id === 'openrouter/free' ? { response_format: { type: 'json_object' } } : {}),
          },
    ),
  })
  const raw = router ? await result.text() : ''
  const reply = (router ? readRouterReply(raw) : await result.json().catch(() => null)) as {
    model?: string
    modelVersion?: string
    provider?: string
    error?: { code?: number | string; metadata?: { error_type?: string } }
    candidates?: { content?: { parts?: { text?: string; thought?: boolean }[] } }[]
    choices?: { message?: { content?: string } }[]
  } | null
  if (!result.ok || reply?.error) {
    const status = result.ok ? routerErrorStatus(reply?.error) : result.status
    if (status === 429)
      throw new ApiError('Límite de solicitudes o cuota alcanzada. Revisa el consumo del proyecto.', 429)
    if (status === 402) throw new ApiError('Saldo insuficiente. Revisa la facturación del proveedor.', 402)
    if ([500, 502, 503, 504, 408].includes(status))
      throw new ApiError(
        `Servicio temporalmente no disponible (${status}). Prueba otro modelo en Tutor IA.`,
        503,
      )
    if (status === 404) throw new ApiError('Modelo sin rutas disponibles. Selecciona otro en Tutor IA.', 503)
    if (status === 401)
      throw new ApiError(
        'El proveedor rechazó la autenticación (401). Comprueba la clave en Tutor IA → Probar conexión.',
        422,
      )
    if (status === 403)
      throw new ApiError('Acceso restringido (403). Revisa los permisos y las políticas del proveedor.', 422)
    throw new ApiError(
      `El proveedor rechazó la petición (${status}). Revisa el modelo y los permisos en Tutor IA.`,
      502,
    )
  }
  if (router && (!reply || !reply.choices?.length)) {
    const problem = !raw.trim()
      ? 'Respuesta vacía'
      : raw.trimStart().startsWith('<')
        ? 'Se recibió HTML en lugar de la respuesta de IA'
        : 'Respuesta incompleta o ilegible'
    let auth = 'No se pudo comprobar la clave. Usa «Probar conexión» en Tutor IA.'
    try {
      await verifyProviderKey('openrouter', key, 4000)
      auth = 'OpenRouter confirmó que la clave es válida.'
    } catch (e) {
      if (e instanceof ApiError && e.status === 422) throw e
    }
    throw new ApiError(
      `${auth} ${problem} (HTTP ${result.status}). Prueba Gemma 4 31B en lugar del modo automático.`,
      502,
    )
  }
  if (!reply) throw new ApiError('El proveedor no devolvió JSON. Prueba otro modelo.', 502)
  const clean = (v: unknown) => (typeof v === 'string' && /^[\w./:~+ -]{1,160}$/.test(v) ? v : '')
  const actual = clean(gemini ? reply.modelVersion : reply.model)
  const id =
    model.id === 'openrouter/free' && (!actual || actual === model.id)
      ? 'automático · modelo no informado'
      : actual || model.id
  const host = router ? clean(reply.provider) : ''
  const verifiedBy = `${gemini ? 'Google' : router ? 'OpenRouter' : 'OpenAI'} · ${id}${host ? ` · ${host}` : ''}`
  const text = gemini
    ? reply.candidates?.[0]?.content?.parts
        ?.filter((p: { thought?: boolean }) => !p.thought)
        .map((p: { text?: string }) => p.text)
        .join('')
    : reply.choices?.[0]?.message?.content
  if (typeof text !== 'string' || !text.includes('{'))
    throw new ApiError(`${verifiedBy}: no devolvió el JSON solicitado.`, 502)
  try {
    const parsed = JSON.parse(text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1))
    return { ...parsed, _verifiedBy: verifiedBy }
  } catch {
    throw new ApiError(`${verifiedBy}: JSON incompleto. Prueba otro modelo.`, 502)
  }
}

export async function verifyCloudConnection(url: string, secret: string) {
  // Older deployments understand read and ignore checkOnly.
  const result = await callSync({ op: 'read', checkOnly: true }, { url, secret })
  if (typeof result.revision !== 'string')
    throw new ApiError(
      'La respuesta no corresponde a DevEnglish 90. Revisa la URL y la versión de Code.gs.',
      502,
    )
}

async function callSync(payload: unknown, config = readCloudConfig()) {
  const { url, secret } = validateCloudConfig(config.url, config.secret)
  if (globalThis.navigator?.onLine === false)
    throw new ApiError('Sin conexión. Recupera el acceso a internet y vuelve a intentarlo.', 503)
  // text/plain avoids a CORS preflight OPTIONS request, which Apps Script web apps do not support.
  let response: Response
  let result: { ok?: boolean; reason?: string; revision?: string } | null
  try {
    response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ secret, payload }),
      signal: AbortSignal.timeout(45000),
    })
    result = await response.json()
  } catch (error) {
    if (error instanceof Error && error.name === 'TimeoutError')
      throw new ApiError('Google tardó más de 45 segundos en responder. Vuelve a intentarlo.', 504)
    throw new ApiError(
      'No se pudo contactar con el script. Comprueba internet, la URL /exec y los permisos en «Gestionar implementaciones»: ejecutar como «Yo» y acceso «Cualquier persona», no «Solo yo».',
      502,
    )
  }
  if (!response.ok || !result)
    throw new ApiError(
      'Revisa la dirección /exec y el acceso «Cualquier persona» en la implementación de Apps Script.',
      502,
    )
  if (result.ok !== true) {
    if (result.reason === 'drive')
      throw new ApiError(
        'El script no puede abrir la carpeta de Drive. Revisa los permisos y FOLDER_ID en Apps Script.',
        403,
      )
    if (result.reason === 'auth')
      throw new ApiError(
        'El secreto no coincide. Revisa SYNC_SECRET en Apps Script y en este dispositivo.',
        403,
      )
    if (result.reason === 'setup')
      throw new ApiError('Ejecuta preparar en Apps Script antes de sincronizar.', 400)
    if (result.reason === 'missing_audio')
      throw new ApiError(
        'Falta un audio en Drive. Restaura el archivo de la papelera antes de reintentar.',
        404,
      )
    if (result.reason === 'different_audio')
      throw new ApiError(
        'Ya existe otro audio con el mismo nombre en Drive. Se detuvo la subida para protegerlo.',
        409,
      )
    throw new ApiError(
      'Google rechazó la operación. Comprueba SYNC_SECRET, los permisos y que ejecutaste preparar.',
      502,
    )
  }
  return result
}

export async function api<T>(action: string, fields: Record<string, unknown> = {}): Promise<T> {
  if (action === 'sync') return (await callSync(fields.payload)) as T
  if (action === 'verifyKey') {
    const model = models.find((m) => m.id === fields.model)
    const key =
      (typeof fields.candidate === 'string' && fields.candidate) || (model ? browserKey(model.provider) : '')
    if (!model || !key) throw new ApiError('Falta la clave del proveedor.', 400)
    return (await verifyProviderKey(model.provider, key)) as T
  }
  if (action === 'ai') {
    const model = models.find((m) => m.id === fields.model)
    const key = model ? browserKey(model.provider) : ''
    if (!model || !key) throw new ApiError('Falta la clave del proveedor en Tutor IA.', 400)
    return (await callAi(fields, key)) as T
  }
  throw new ApiError('Acción no compatible.', 400)
}

export async function base64(blob: Blob) {
  const bytes = new Uint8Array(await blob.arrayBuffer())
  let s = ''
  for (let i = 0; i < bytes.length; i += 32768) s += String.fromCharCode(...bytes.subarray(i, i + 32768))
  return btoa(s)
}
