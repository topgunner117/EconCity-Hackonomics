import type { IncomingMessage, ServerResponse } from 'node:http'
import { createHelperReply, HelperApiError } from '../server/econHelper.js'

interface ApiRequest extends IncomingMessage {
  body?: unknown
}

export default async function handler(request: ApiRequest, response: ServerResponse) {
  response.setHeader('Content-Type', 'application/json; charset=utf-8')
  if (request.method !== 'POST') {
    response.statusCode = 405
    response.setHeader('Allow', 'POST')
    response.end(JSON.stringify({ error: 'Use POST for helper questions.' }))
    return
  }

  try {
    const result = await createHelperReply(request.body)
    response.statusCode = 200
    response.end(JSON.stringify(result))
  } catch (error) {
    const status = error instanceof HelperApiError ? error.status : 500
    const message = error instanceof HelperApiError ? error.message : 'The helper encountered an unexpected error.'
    response.statusCode = status
    response.end(JSON.stringify({ error: message }))
  }
}
