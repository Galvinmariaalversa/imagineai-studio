const MODEL_ID = '@cf/black-forest-labs/flux-1-schnell'

export const config = {
  runtime: 'edge',
}

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json' },
  })
}

export default async function handler(request: Request): Promise<Response> {
  if (request.method !== 'POST') {
    return json({ error: 'Method not allowed' }, 405)
  }

  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID
  const apiToken = process.env.CLOUDFLARE_API_TOKEN

  if (!accountId || !apiToken) {
    return json(
      {
        error:
          'Cloudflare Workers AI is not configured. Set CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN in your deployment Environment Variables.',
      },
      503,
    )
  }

  try {
    const body = (await request.json()) as {
      prompt?: string
      steps?: number
    }

    const prompt = typeof body.prompt === 'string' ? body.prompt.trim() : ''
    if (!prompt) {
      return json({ error: 'Prompt is required.' }, 400)
    }

    const steps = Math.min(8, Math.max(1, Math.round(Number(body.steps) || 4)))
    const startedAt = Date.now()

    const cfRes = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${accountId}/ai/run/${MODEL_ID}`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiToken}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt, steps }),
      },
    )

    if (!cfRes.ok) {
      const text = await cfRes.text()
      return json({ error: `Cloudflare AI error (${cfRes.status}): ${text}` }, cfRes.status)
    }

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
      model: MODEL_ID,
      steps,
      seed: null,
      durationMs: Date.now() - startedAt,
    })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unexpected inference error.'
    return json({ error: message }, 500)
  }
}
