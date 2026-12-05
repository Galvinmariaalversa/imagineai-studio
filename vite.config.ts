import { fileURLToPath, URL } from 'node:url'
import type { IncomingMessage, ServerResponse } from 'node:http'

import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'

const FLUX_MODEL = '@cf/black-forest-labs/flux-1-schnell'

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = []
    req.on('data', (chunk: Buffer) => chunks.push(chunk))
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')))
    req.on('error', reject)
  })
}

function sendJson(res: ServerResponse, status: number, payload: unknown) {
  res.statusCode = status
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(payload))
}

function cloudflareAiDevPlugin(accountId: string, apiToken: string): Plugin {
  return {
    name: 'imagineai-cloudflare-dev-proxy',
    configureServer(server) {
      server.middlewares.use('/api/generate', async (req, res, next) => {
        if (req.method !== 'POST') {
          next()
          return
        }

        if (!accountId || !apiToken) {
          sendJson(res, 503, {
            error:
              'Add CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN to .env.local to run real FLUX.1-schnell inference.',
          })
          return
        }

        try {
          const raw = await readBody(req)
          const parsed = JSON.parse(raw || '{}') as {
            prompt?: string
            steps?: number
            seed?: number
          }
          const prompt = typeof parsed.prompt === 'string' ? parsed.prompt.trim() : ''
          if (!prompt) {
            sendJson(res, 400, { error: 'Prompt is required.' })
            return
          }

          const steps = Math.min(8, Math.max(1, Math.round(Number(parsed.steps) || 4)))
          const seed = Number.isFinite(parsed.seed) ? Math.floor(Number(parsed.seed)) : undefined
          const startedAt = Date.now()

          const cfRes = await fetch(
            `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/${FLUX_MODEL}`,
            {
              method: 'POST',
              headers: {
                Authorization: `Bearer ${apiToken}`,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                prompt,
                steps,
              }),
            },
          )

          if (!cfRes.ok) {
            const errText = await cfRes.text()
            sendJson(res, cfRes.status, {
              error: `Cloudflare Workers AI (${cfRes.status}): ${errText}`,
            })
            return
          }

          const data = (await cfRes.json()) as {
            result?: { image?: string }
            errors?: Array<{ message?: string }>
          }

          if (!data.result?.image) {
            sendJson(res, 502, {
              error: data.errors?.[0]?.message ?? 'No image returned from Cloudflare Workers AI.',
            })
            return
          }

          sendJson(res, 200, {
            image: `data:image/jpeg;base64,${data.result.image}`,
            model: FLUX_MODEL,
            steps,
            seed: seed ?? null,
            durationMs: Date.now() - startedAt,
          })
        } catch (err) {
          sendJson(res, 500, {
            error: err instanceof Error ? err.message : 'Inference request failed.',
          })
        }
      })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [
      react(),
      tailwindcss(),
      cloudflareAiDevPlugin(env.CLOUDFLARE_ACCOUNT_ID ?? '', env.CLOUDFLARE_API_TOKEN ?? ''),
    ],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  }
})
