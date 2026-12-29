import { base64 } from './api'

export async function prepareAudio(blob: Blob, model: string) {
  if (!blob.size) throw new Error('La grabación está vacía.')
  const mime = blob.type.split(';')[0]
  if (
    model.startsWith('gemini-') &&
    ['audio/ogg', 'audio/webm', 'audio/wav', 'audio/mpeg'].includes(mime) &&
    blob.size < 3900000
  )
    return { mime, audio: await base64(blob) }
  const { Mp3Encoder } = await import('@breezystack/lamejs')
  const ctx = new AudioContext()
  try {
    const decoded = await ctx.decodeAudioData(await blob.arrayBuffer())
    if (decoded.duration > 600) throw new Error('El análisis admite hasta 10 minutos por intento.')
    const offline = new OfflineAudioContext(1, Math.ceil(decoded.duration * 16000), 16000)
    const src = offline.createBufferSource()
    src.buffer = decoded
    src.connect(offline.destination)
    src.start()
    const samples = (await offline.startRendering()).getChannelData(0)
    const pcm = Int16Array.from(samples, (x) => Math.max(-1, Math.min(x, 1)) * 32767)
    const encoder = new Mp3Encoder(1, 16000, 48)
    const chunks = []
    for (let i = 0; i < pcm.length; i += 1152)
      chunks.push(new Uint8Array(encoder.encodeBuffer(pcm.subarray(i, i + 1152))))
    chunks.push(new Uint8Array(encoder.flush()))
    return { mime: 'audio/mpeg', audio: await base64(new Blob(chunks)) }
  } finally {
    await ctx.close()
  }
}
