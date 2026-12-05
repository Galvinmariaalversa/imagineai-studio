export interface GenerateRequest {
  model: string
  prompt: string
  negativePrompt?: string
  width?: number
  height?: number
  steps?: number
  guidance?: number
}

export interface GenerateResponse {
  image: string
  model: string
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
    durationMs: payload.durationMs ?? 0,
  }
}

export async function generateImageBatch({
  model,
  prompt,
  negativePrompt,
  width,
  height,
  count,
  steps,
  guidance,
  baseSeed,
}: {
  model: string
  prompt: string
  negativePrompt?: string
  width: number
  height: number
  count: number
  steps: number
  guidance: number
  baseSeed: number
}): Promise<GeneratedAsset[]> {
  const jobs = Array.from({ length: count }, (_, index) => {
    const itemSeed = baseSeed + index
    return generateSingleImage({
      model,
      prompt,
      negativePrompt,
      width,
      height,
      steps,
      guidance,
    }).then((result) => ({
      id: `gen-${itemSeed}-${Date.now()}-${index}`,
      title: prompt.slice(0, 48) || 'Generated image',
      src: result.image,
      prompt,
      seed: itemSeed,
      durationMs: result.durationMs,
      isGenerated: true as const,
    }))
  })

  return Promise.all(jobs)
}

export async function cropDataUrlToAspectRatio(
  dataUrl: string,
  targetWidth: number,
  targetHeight: number,
): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image()
    img.onload = () => {
      const targetRatio = targetWidth / targetHeight
      const srcRatio = img.width / img.height

      if (Math.abs(targetRatio - srcRatio) < 0.02) {
        resolve(dataUrl)
        return
      }

      let sx = 0
      let sy = 0
      let sw = img.width
      let sh = img.height

      if (srcRatio > targetRatio) {
        sw = Math.round(img.height * targetRatio)
        sx = Math.round((img.width - sw) / 2)
      } else {
        sh = Math.round(img.width / targetRatio)
        sy = Math.round((img.height - sh) / 2)
      }

      const canvas = document.createElement('canvas')
      canvas.width = targetWidth
      canvas.height = targetHeight
      const ctx = canvas.getContext('2d')
      if (!ctx) {
        resolve(dataUrl)
        return
      }
      ctx.drawImage(img, sx, sy, sw, sh, 0, 0, targetWidth, targetHeight)
      resolve(canvas.toDataURL('image/png'))
    }
    img.onerror = () => resolve(dataUrl)
    img.src = dataUrl
  })
}
