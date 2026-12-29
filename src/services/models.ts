export const models = [
  { id: 'gemini-3.5-flash-lite', name: 'Gemini 3.5 Flash-Lite', provider: 'gemini', audio: true },
  { id: 'gemini-3.8-flash', name: 'Gemini 3.8 Flash', provider: 'gemini', audio: true },
  {
    id: 'google/gemma-4-26b-a4b-it:free',
    name: 'Gemma 4 26B · OpenRouter gratis',
    provider: 'openrouter',
    audio: false,
  },
  { id: 'openrouter/free', name: 'OpenRouter · automático gratis', provider: 'openrouter', audio: false },
  {
    id: 'google/gemma-4-31b-it:free',
    name: 'Gemma 4 31B · OpenRouter gratis',
    provider: 'openrouter',
    audio: false,
  },
  { id: 'z-ai/glm-5.3:free', name: 'GLM 5.3 · OpenRouter gratis', provider: 'openrouter', audio: false },
  {
    id: 'nvidia/nemotron-3-nano-omni-30b-a3b-reasoning:free',
    name: 'Nemotron Omni · OpenRouter',
    provider: 'openrouter',
    audio: true,
  },
  { id: 'gpt-4o-mini', name: 'OpenAI · GPT-4o mini (pago)', provider: 'openai', audio: false },
  { id: 'gpt-audio-mini', name: 'OpenAI · Audio mini (pago)', provider: 'openai', audio: true },
] as const

export type AiRuntimeConfig = { text: string; voice: string; backup?: boolean }

export function configuration(available: string[], text?: string, voice?: string): AiRuntimeConfig {
  const free = models.filter((m) => m.provider !== 'openai' && available.includes(m.id))
  const choose = (id: string | undefined, audio: boolean) => {
    if (id === undefined)
      return audio
        ? (free.find((m) => m.audio)?.id ?? '')
        : ((free.find((m) => m.provider === 'openrouter' && !m.audio) ?? free[0])?.id ?? '')
    return models.find((m) => m.id === id && available.includes(id) && (!audio || m.audio))?.id ?? ''
  }
  return { text: choose(text, false), voice: choose(voice, true) }
}

export const modelLabel = (id: string) => models.find((m) => m.id === id)?.name ?? 'Configurar IA'
