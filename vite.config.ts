import { fileURLToPath, URL } from 'node:url'
import type { IncomingMessage, ServerResponse } from 'node:http'

import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv, type Plugin } from 'vite'

const MODEL_MAP: Record<string, string> = {
  'flux-pro': '@cf/black-forest-labs/flux-1-schnell',
  'sdxl-lightning': '@cf/leonardo/phoenix-1.0',
  'photoreal-v4': '@cf/leonardo/lucid-origin',
  'concept-v2': '@cf/black-forest-labs/flux-1-schnell',
}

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

function buildCfPayload(
  cfModel: string,
  input: {
    prompt: string
    negativePrompt?: string
    width?: number
    height?: number
    steps?: number
    guidance?: number
  },
) {
  if (cfModel.includes('flux-1-schnell')) {
    return {
      prompt: input.prompt,
      steps: Math.min(8, Math.max(1, Math.round((Number(input.steps) || 24) / 6))),
    }
  }

  const numSteps = Math.min(25, Math.max(10, Math.round(Number(input.steps) || 20)))

  return {
    prompt: input.prompt,
    ...(input.negativePrompt ? { negative_prompt: input.negativePrompt } : {}),
    width: Math.min(1024, Math.max(256, Math.round(Number(input.width) || 1024))),
    height: Math.min(1024, Math.max(256, Math.round(Number(input.height) || 1024))),
    num_steps: numSteps,
    guidance: Math.min(15, Math.max(1, Number(input.guidance) || 7.5)),
  }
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
              'Add CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN to .env.local to run real AI inference.',
          })
          return
        }

        try {
          const raw = await readBody(req)
          const parsed = JSON.parse(raw || '{}') as {
            model?: string
            prompt?: string
            negativePrompt?: string
            width?: number
            height?: number
            steps?: number
            guidance?: number
          }
          const prompt = typeof parsed.prompt === 'string' ? parsed.prompt.trim() : ''
          if (!prompt) {
            sendJson(res, 400, { error: 'Prompt is required.' })
            return
          }

          const cfModel = MODEL_MAP[parsed.model ?? 'flux-pro'] ?? MODEL_MAP['flux-pro']!
          const payload = buildCfPayload(cfModel, {
            prompt,
            negativePrompt: parsed.negativePrompt,
            width: parsed.width,
            height: parsed.height,
            steps: parsed.steps,
            guidance: parsed.guidance,
          })
          const startedAt = Date.now()

          const cfRes = await fetch(
            `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/${cfModel}`,
            {
              method: 'POST',
              headers: {
                Authorization: `Bearer ${apiToken}`,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify(payload),
            },
          )

          if (!cfRes.ok) {
            const errText = await cfRes.text()
            sendJson(res, cfRes.status, {
              error: `Cloudflare Workers AI (${cfRes.status}): ${errText}`,
            })
            return
          }

          const contentType = cfRes.headers.get('content-type') ?? ''
          if (contentType.includes('application/json')) {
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
              model: cfModel,
              durationMs: Date.now() - startedAt,
            })
            return
          }

          const buf = Buffer.from(await cfRes.arrayBuffer())
          const mime = contentType.includes('jpeg') ? 'image/jpeg' : 'image/png'
          sendJson(res, 200, {
            image: `data:${mime};base64,${buf.toString('base64')}`,
            model: cfModel,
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
