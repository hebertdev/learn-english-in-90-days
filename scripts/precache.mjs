import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'

const shell = [
  '/index.html',
  '/theme.js',
  '/manifest.webmanifest',
  '/favicon.svg',
  '/icon-192.png',
  '/icon-512.png',
]
const assets = readdirSync('dist/assets')
  .sort()
  .map((name) => `/assets/${name}`)
const sw = readFileSync('public/sw.js', 'utf8').replace(
  "'BUILD_SHELL'",
  [...shell, ...assets].map((name) => JSON.stringify(name)).join(', '),
)
const hash = createHash('sha256').update(sw)
for (const path of shell) hash.update(readFileSync(`dist${path}`))
writeFileSync('dist/sw.js', sw.replace('BUILD_ID', hash.digest('hex').slice(0, 16)))
