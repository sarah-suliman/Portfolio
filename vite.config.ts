import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import chat from './api/chat.js'

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    tailwindcss(),
    babel({ presets: [reactCompilerPreset()] }),
    {
      name: 'cloudy-local-api',
      configureServer(server) {
        const env = loadEnv(mode, server.config.envDir, 'OPENAI_')
        if (env.OPENAI_API_KEY) process.env.OPENAI_API_KEY ??= env.OPENAI_API_KEY
        if (env.OPENAI_MODEL) process.env.OPENAI_MODEL ??= env.OPENAI_MODEL

        server.middlewares.use('/api/chat', async (request, response) => {
          response.setHeader('Content-Type', 'application/json')
          const reply = {
            status(code: number) {
              response.statusCode = code
              return { json: (body: unknown) => response.end(JSON.stringify(body)) }
            },
          }

          let body: unknown
          if (request.method === 'POST') {
            try {
              let input = ''
              for await (const chunk of request) {
                input += chunk
                if (input.length > 64_000) {
                  reply.status(413).json({ error: 'The message is too large.' })
                  return
                }
              }
              body = JSON.parse(input)
            } catch {
              reply.status(400).json({ error: 'Invalid JSON request.' })
              return
            }
          }

          await chat({ method: request.method, body }, reply)
        })
      },
    },
  ],
}))
