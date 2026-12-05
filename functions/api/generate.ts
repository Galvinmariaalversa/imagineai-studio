interface Env {
  AI?: {
    run: (model: string, input: Record<string, unknown>) => Promise<{ image?: string } | ReadableStream | ArrayBuffer>
  }
  CLOUDFLARE_ACCOUNT_ID?: string
  CLOUDFLARE_API_TOKEN?: string
}

const MODEL_MAP: Record<string, string> = {
  'flux-pro': '@cf/black-forest-labs/flux-1-schnell',
  'sdxl-lightning': '@cf/bytedance/stable-diffusion-xl-lightning',
  'photoreal-v4': '@cf/stabilityai/stable-diffusion-xl-base-1.0',
  'concept-v2': '@cf/black-forest-labs/flux-1-schnell',
}

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer)
  let binary = ''
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]!)
  }
  return btoa(binary)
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

  const isLightning = cfModel.includes('lightning')
  const numSteps = isLightning
    ? Math.min(8, Math.max(2, Math.round((Number(input.steps) || 24) / 6)))
    : Math.min(20, Math.max(10, Math.round(Number(input.steps) || 20)))

  return {
    prompt: input.prompt,
    ...(input.negativePrompt ? { negative_prompt: input.negativePrompt } : {}),
    width: Math.min(1024, Math.max(256, Math.round(Number(input.width) || 1024))),
    height: Math.min(1024, Math.max(256, Math.round(Number(input.height) || 1024))),
    num_steps: numSteps,
    guidance: Math.min(15, Math.max(1, Number(input.guidance) || 7.5)),
  }
}

export async function onRequestPost(context: { request: Request; env: Env }): Promise<Response> {
  try {
    const body = (await context.request.json()) as {
      model?: string
      prompt?: string
      negativePrompt?: string
      width?: number
      height?: number
      steps?: number
      guidance?: number
    }

    const prompt = typeof body.prompt === 'string' ? body.prompt.trim() : ''
    if (!prompt) {
      return json({ error: 'Prompt is required.' }, 400)
    }

    const cfModel = MODEL_MAP[body.model ?? 'flux-pro'] ?? MODEL_MAP['flux-pro']!
    const payload = buildCfPayload(cfModel, {
      prompt,
      negativePrompt: body.negativePrompt,
      width: body.width,
      height: body.height,
      steps: body.steps,
      guidance: body.guidance,
    })
    const startedAt = Date.now()

    if (context.env.AI) {
      const output = await context.env.AI.run(cfModel, payload)

      if (output && typeof output === 'object' && 'image' in output && typeof output.image === 'string') {
        return json({
          image: `data:image/jpeg;base64,${output.image}`,
          model: cfModel,
          durationMs: Date.now() - startedAt,
        })
      }

      if (output instanceof ReadableStream || output instanceof ArrayBuffer) {
        const buffer = output instanceof ArrayBuffer ? output : await new Response(output).arrayBuffer()
        return json({
          image: `data:image/png;base64,${arrayBufferToBase64(buffer)}`,
          model: cfModel,
          durationMs: Date.now() - startedAt,
        })
      }
    }

    const accountId = context.env.CLOUDFLARE_ACCOUNT_ID
    const apiToken = context.env.CLOUDFLARE_API_TOKEN
    if (!accountId || !apiToken) {
      return json(
        {
          error:
            'Cloudflare Workers AI is not configured. Bind AI in Cloudflare Pages or set CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN.',
        },
        503,
      )
    }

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
      const text = await cfRes.text()
      return json({ error: `Cloudflare AI error (${cfRes.status}): ${text}` }, cfRes.status)
    }

    const contentType = cfRes.headers.get('content-type') ?? ''
    if (contentType.includes('application/json')) {
      const data = (await cfRes.json()) as {
        result?: { image?: string }
        errors?: Array<{ message?: string }>
      }

      if (!data.result?.image) {
        const msg = data.errors?.[0]?.message ?? 'No image returned from Cloudflare Workers AI.'
        return json({ error: msg }, 502)
      }

      return json({
        image: `data:image/jpeg;base64,${data.result.image}`,
        model: cfModel,
        durationMs: Date.now() - startedAt,
      })
    }

    const buffer = await cfRes.arrayBuffer()
    return json({
      image: `data:image/png;base64,${arrayBufferToBase64(buffer)}`,
      model: cfModel,
      durationMs: Date.now() - startedAt,
    })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unexpected inference error.'
    return json({ error: message }, 500)
  }
}
