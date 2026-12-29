export function normalizeAlignmentKey(text: string): string {
  return text.trim().replace(/\s+/g, ' ')
}

export function hashSentencePair(en: string, es: string): string {
  const input = `${normalizeAlignmentKey(en)}\n${normalizeAlignmentKey(es)}`
  let h1 = 0x811c9dc5
  let h2 = 0x9e3779b9
  for (let i = 0; i < input.length; i++) {
    const ch = input.charCodeAt(i)
    h1 ^= ch
    h1 = Math.imul(h1, 0x01000193) >>> 0
    h2 ^= ch
    h2 = Math.imul(h2, 0x85ebca6b) >>> 0
  }
  return `${h1.toString(36)}_${h2.toString(36)}`
}
