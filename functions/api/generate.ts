interface Env {
  AI?: {
    run: (model: string, input: Record<string, unknown>) => Promise<{ image?: string } | ReadableStream | ArrayBuffer>
  }
  CLOUDFLARE_ACCOUNT_ID?: string
  CLOUDFLARE_API_TOKEN?: string
}

const MODEL_ID = '@cf/black-forest-labs/flux-1-schnell'

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

export async function onRequestPost(context: { request: Request; env: Env }): Promise<Response> {
  try {
    const body = (await context.request.json()) as {
      prompt?: string
      steps?: number
      seed?: number
    }

    const prompt = typeof body.prompt === 'string' ? body.prompt.trim() : ''
    if (!prompt) {
      return json({ error: 'Prompt is required.' }, 400)
    }

    const steps = Math.min(8, Math.max(1, Math.round(Number(body.steps) || 4)))
    const seed = Number.isFinite(body.seed) ? Math.floor(Number(body.seed)) : undefined
    const startedAt = Date.now()

    if (context.env.AI) {
      const output = await context.env.AI.run(MODEL_ID, {
        prompt,
        steps,
      })

      if (output && typeof output === 'object' && 'image' in output && typeof output.image === 'string') {
        return json({
          image: `data:image/jpeg;base64,${output.image}`,
          model: MODEL_ID,
          steps,
          seed: seed ?? null,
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
      `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/${MODEL_ID}`,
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
      const text = await cfRes.text()
      return json({ error: `Cloudflare AI error (${cfRes.status}): ${text}` }, cfRes.status)
    }

    const data = (await cfRes.json()) as {
      success?: boolean
      result?: { image?: string }
      errors?: Array<{ message?: string }>
    }

    if (!data.result?.image) {
      const msg = data.errors?.[0]?.message ?? 'No image returned from Cloudflare Workers AI.'
      return json({ error: msg }, 502)
    }

    return json({
      image: `data:image/jpeg;base64,${data.result.image}`,
      model: MODEL_ID,
      steps,
      seed: seed ?? null,
      durationMs: Date.now() - startedAt,
    })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unexpected inference error.'
    return json({ error: message }, 500)
  }
}
