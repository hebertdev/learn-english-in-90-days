import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'

const assets = readdirSync('dist/assets')
  .sort()
  .map((name) => `/assets/${name}`)
const sw = readFileSync('public/sw.js', 'utf8').replace(
  "'BUILD_ASSETS'",
  assets.map((name) => JSON.stringify(name)).join(','),
)
const hash = createHash('sha256')
  .update(sw)
  .update(readFileSync('dist/index.html'))
  .digest('hex')
  .slice(0, 16)
writeFileSync('dist/sw.js', sw.replace('BUILD_ID', hash))
