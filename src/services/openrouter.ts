type RouterReply = {
  model?: string
  provider?: string
  error?: { code?: string | number; metadata?: { error_type?: string } }
  choices?: {
    delta?: { content?: string }
    message?: { content?: string }
    finish_reason?: string
    error?: RouterReply['error']
  }[]
}

// Some routes return a complete JSON document, others use SSE with keep-alive comments.
export function readRouterReply(raw: string): RouterReply | null {
  const body = raw
    .trim()
    .replace(/^:[^\r\n]*\r?$/gm, '')
    .trim()
  if (!body) return null
  try {
    if (!/^data:/m.test(body)) {
      const reply = JSON.parse(body)
      return reply && typeof reply === 'object' && !Array.isArray(reply) ? reply : null
    }
    let model: string | undefined
    let provider: string | undefined
    let content = ''
    let finished = false
    for (const event of body.split(/\r?\n\r?\n/)) {
      const data = event
        .split(/\r?\n/)
        .filter((line) => line.startsWith('data:'))
        .map((line) => line.slice(5).trimStart())
        .join('\n')
        .trim()
      if (!data) continue
      if (data === '[DONE]') {
        finished = true
        break
      }
      const chunk = JSON.parse(data) as RouterReply
      const choice = chunk.choices?.[0]
      model = chunk.model || model
      provider = chunk.provider || provider
      const error = chunk.error ?? choice?.error
      if (error) return { model, provider, error }
      const text = choice?.delta?.content ?? choice?.message?.content
      if (typeof text === 'string') content += text
      if (choice?.finish_reason || choice?.message) finished = true
    }
    return finished && content ? { model, provider, choices: [{ message: { content } }] } : null
  } catch {
    return null
  }
}

export function routerErrorStatus(error: RouterReply['error']) {
  const type = error?.metadata?.error_type
  switch (type) {
    case 'authentication':
      return 401
    case 'permission_denied':
    case 'refusal':
    case 'content_policy_violation':
      return 403
    case 'payment_required':
      return 402
    case 'rate_limit_exceeded':
      return 429
    case 'provider_overloaded':
    case 'provider_unavailable':
    case 'timeout':
      return 503
    default:
      return Number(error?.code) || 502
  }
}
