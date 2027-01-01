const CACHE_PREFIX = 'devenglish-90-'
const CACHE = `${CACHE_PREFIX}BUILD_ID`
const SHELL = ['BUILD_SHELL']

async function installVersion() {
  const cache = await caches.open(CACHE)
  try {
    await cache.addAll(
      SHELL.map((path) => (path.startsWith('/assets/') ? path : new Request(path, { cache: 'reload' }))),
    )
  } catch (error) {
    await caches.delete(CACHE)
    throw error
  }
  await self.skipWaiting()
}

async function previousVersions() {
  return (await caches.keys()).filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE)
}

async function activateVersion() {
  // Una pestaña que ya estaba abierta todavía puede pedir los archivos de la versión anterior.
  const olderVersions = (await previousVersions()).slice(0, -1)
  await Promise.all(olderVersions.map((key) => caches.delete(key)))
  await self.clients.claim()
}

async function navigate(request) {
  let response
  try {
    response = await fetch(request, { cache: 'no-cache' })
    if (response.ok) return response
  } catch {
    // Si no hay conexión, abre la versión completa que quedó guardada.
  }
  return (await caches.match('/index.html', { cacheName: CACHE })) ?? response ?? Response.error()
}

async function cachedResource(path) {
  const resource = await caches.match(path, { cacheName: CACHE })
  if (resource || !path.startsWith('/assets/')) return resource
  const previous = (await previousVersions()).at(-1)
  if (previous) return caches.match(path, { cacheName: previous })
}

self.addEventListener('install', (event) => {
  event.waitUntil(installVersion())
})
self.addEventListener('activate', (event) => {
  event.waitUntil(activateVersion())
})
self.addEventListener('fetch', (event) => {
  const { request } = event
  const url = new URL(request.url)
  if (request.method !== 'GET' || url.origin !== self.location.origin) return
  if (request.mode === 'navigate') {
    event.respondWith(navigate(request))
    return
  }
  const path = url.pathname
  if (!SHELL.includes(path) && !path.startsWith('/assets/')) return
  event.respondWith(cachedResource(path).then((cached) => cached ?? fetch(request)))
})
