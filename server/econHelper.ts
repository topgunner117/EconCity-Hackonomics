import { buildHelperPrompt, type HelperGameContext } from './helperPrompt.js'

export interface HelperMessage {
  role: 'user' | 'assistant'
  content: string
}

export interface HelperRequest {
  messages: HelperMessage[]
  context: HelperGameContext
}

export class HelperApiError extends Error {
  status: number

  constructor(status: number, message: string) {
    super(message)
    this.status = status
  }
}

function sanitizeMessages(input: unknown): HelperMessage[] {
  if (!Array.isArray(input)) throw new HelperApiError(400, 'Messages must be an array.')
  const messages = input.slice(-8).map(item => {
    if (!item || typeof item !== 'object') throw new HelperApiError(400, 'A message is malformed.')
    const candidate = item as Record<string, unknown>
    if (candidate.role !== 'user' && candidate.role !== 'assistant') throw new HelperApiError(400, 'A message role is invalid.')
    if (typeof candidate.content !== 'string' || !candidate.content.trim()) throw new HelperApiError(400, 'A message is empty.')
    return { role: candidate.role as HelperMessage['role'], content: candidate.content.trim().slice(0, 700) }
  })
  if (!messages.some(message => message.role === 'user')) throw new HelperApiError(400, 'Ask the helper a question first.')
  return messages
}

function validateContext(input: unknown): HelperGameContext {
  if (!input || typeof input !== 'object') throw new HelperApiError(400, 'Game context is missing.')
  const context = input as HelperGameContext
  if (!context.scenario || typeof context.scenario.question !== 'string') throw new HelperApiError(400, 'Scenario context is missing.')
  return context
}

export async function createHelperReply(input: unknown) {
  const request = input as Partial<HelperRequest>
  const messages = sanitizeMessages(request?.messages)
  const context = validateContext(request?.context)
  const apiKey = process.env.DEEPSEEK_API_KEY?.trim()
  if (!apiKey) throw new HelperApiError(503, 'The EconEducation Helper needs a DeepSeek API key. Add DEEPSEEK_API_KEY to .env.local, then restart the game server.')

  const baseUrl = (process.env.DEEPSEEK_BASE_URL?.trim() || 'https://api.deepseek.com').replace(/\/$/, '')
  const model = process.env.DEEPSEEK_MODEL?.trim() || 'deepseek-v4-flash'
  const controller = new AbortController()
  const timeout = setTimeout(() => controller.abort(), 20_000)

  try {
    const response = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        model,
        messages: [{ role: 'system', content: buildHelperPrompt(context) }, ...messages],
        thinking: { type: 'disabled' },
        max_tokens: 450,
        temperature: 0.4,
      }),
      signal: controller.signal,
    })

    if (!response.ok) {
      if (response.status === 401 || response.status === 403) throw new HelperApiError(502, 'The DeepSeek API key was rejected. Check DEEPSEEK_API_KEY and restart the server.')
      if (response.status === 429) throw new HelperApiError(429, 'The helper is receiving too many questions. Wait a moment and try again.')
      throw new HelperApiError(502, 'DeepSeek could not answer right now. Try again in a moment.')
    }

    const data = await response.json() as { choices?: Array<{ message?: { content?: string } }> }
    const content = data.choices?.[0]?.message?.content?.trim()
    if (!content) throw new HelperApiError(502, 'The helper returned an empty response. Try rephrasing the question.')
    return { message: content.replace(/\s*\u2014\s*/g, ', ').replace(/\s*\u2013\s*/g, '-').slice(0, 4000) }
  } catch (error) {
    if (error instanceof HelperApiError) throw error
    if (error instanceof Error && error.name === 'AbortError') throw new HelperApiError(504, 'The helper took too long to answer. Try a shorter question.')
    throw new HelperApiError(502, 'The helper could not reach DeepSeek. Check the network connection and try again.')
  } finally {
    clearTimeout(timeout)
  }
}
