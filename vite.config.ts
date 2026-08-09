import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import type { IncomingMessage, ServerResponse } from 'node:http'
import { createHelperReply, HelperApiError } from './server/econHelper'

async function readJson(request: IncomingMessage) {
  let body = ''
  for await (const chunk of request) {
    body += chunk.toString()
    if (body.length > 30_000) throw new HelperApiError(413, 'The helper request is too large.')
  }
  try { return JSON.parse(body) as unknown } catch { throw new HelperApiError(400, 'The helper request is not valid JSON.') }
}

function econHelperPlugin() {
  return {
    name: 'econcity-helper-api',
    configureServer(server: { middlewares: { use: (path: string, handler: (request: IncomingMessage, response: ServerResponse) => Promise<void>) => void } }) {
      server.middlewares.use('/api/econ-helper', async (request, response) => {
        response.setHeader('Content-Type', 'application/json; charset=utf-8')
        if (request.method !== 'POST') {
          response.statusCode = 405
          response.end(JSON.stringify({ error: 'Use POST for helper questions.' }))
          return
        }
        try {
          const result = await createHelperReply(await readJson(request))
          response.statusCode = 200
          response.end(JSON.stringify(result))
        } catch (error) {
          response.statusCode = error instanceof HelperApiError ? error.status : 500
          response.end(JSON.stringify({ error: error instanceof HelperApiError ? error.message : 'The helper encountered an unexpected error.' }))
        }
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const helperEnvironment = loadEnv(mode, process.cwd(), 'DEEPSEEK_')
  Object.entries(helperEnvironment).forEach(([key, value]) => {
    if (!process.env[key]) process.env[key] = value
  })
  return { plugins: [react(), econHelperPlugin()] }
})
