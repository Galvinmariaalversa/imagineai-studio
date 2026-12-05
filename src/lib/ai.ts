export interface GenerateRequest {
  prompt: string
  steps?: number
  seed?: number
}

export interface GenerateResponse {
  image: string
  model: string
  steps: number
  seed: number | null
  durationMs: number
}

export interface GeneratedAsset {
  id: string
  title: string
  src: string
  prompt: string
  seed: number
  durationMs: number
  isGenerated: true
}

export async function generateSingleImage(input: GenerateRequest): Promise<GenerateResponse> {
  const response = await fetch('/api/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(input),
  })

  const payload = (await response.json().catch(() => ({}))) as Partial<GenerateResponse> & {
    error?: string
  }

  if (!response.ok || !payload.image) {
    throw new Error(payload.error || `Generation failed with status ${response.status}`)
  }

  return {
    image: payload.image,
    model: payload.model ?? '@cf/black-forest-labs/flux-1-schnell',
    steps: payload.steps ?? input.steps ?? 4,
    seed: payload.seed ?? input.seed ?? null,
    durationMs: payload.durationMs ?? 0,
  }
}

export async function generateImageBatch({
  prompt,
  count,
  steps,
  baseSeed,
}: {
  prompt: string
  count: number
  steps: number
  baseSeed: number
}): Promise<GeneratedAsset[]> {
  const schnellSteps = Math.min(8, Math.max(1, Math.round(steps / 6)))

  const jobs = Array.from({ length: count }, (_, index) => {
    const itemSeed = baseSeed + index
    return generateSingleImage({
      prompt,
      steps: schnellSteps,
      seed: itemSeed,
    }).then((result) => ({
      id: `gen-${itemSeed}-${Date.now()}-${index}`,
      title: prompt.slice(0, 48) || 'Generated image',
      src: result.image,
      prompt,
      seed: result.seed ?? itemSeed,
      durationMs: result.durationMs,
      isGenerated: true as const,
    }))
  })

  return Promise.all(jobs)
}
