import { useEffect, useMemo, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'

import { Alert } from '@/components/ui/Alert'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { buttonClassName } from '@/components/ui/buttonStyles'
import {
  ApertureIcon,
  ArrowRightIcon,
  CheckIcon,
  ChevronDownIcon,
  ClockIcon,
  CopyIcon,
  DownloadIcon,
  LockIcon,
  RefreshIcon,
  SparkIcon,
} from '@/components/ui/Icons'
import { Modal } from '@/components/ui/Modal'
import { SafeImage } from '@/components/ui/SafeImage'
import { SegmentedControl } from '@/components/ui/SegmentedControl'
import { Select } from '@/components/ui/Select'
import { Textarea } from '@/components/ui/Textarea'
import { useToast } from '@/components/ui/toastContext'
import { showcaseImages, type ShowcaseImage } from '@/data/showcase'
import { cropDataUrlToAspectRatio, generateImageBatch, type GeneratedAsset } from '@/lib/ai'
import { cn } from '@/lib/cn'

type GenerationStatus = 'idle' | 'queued' | 'running' | 'finishing' | 'succeeded' | 'failed'
type Resolution = '512' | '1024'
type Ratio = '1:1' | '4:5' | '3:2' | '16:9' | '9:16'
type ModelId = 'flux-pro' | 'sdxl-lightning' | 'photoreal-v4' | 'concept-v2'

const models: Array<{
  id: ModelId
  name: string
  tag: string
  multiplier: number
  speed: string
}> = [
  { id: 'flux-pro', name: 'FLUX.1 Schnell', tag: 'Fast', multiplier: 1, speed: '~3s' },
  { id: 'sdxl-lightning', name: 'Leonardo Phoenix 1.0', tag: 'Balanced', multiplier: 1, speed: '~5s' },
  { id: 'photoreal-v4', name: 'Leonardo Lucid Origin', tag: 'Ultra', multiplier: 2, speed: '~6s' },
  { id: 'concept-v2', name: 'FLUX.1 Concept', tag: 'Stylized', multiplier: 1, speed: '~3s' },
]

const ratioMeta: Array<{ value: Ratio; w: number; h: number }> = [
  { value: '1:1', w: 16, h: 16 },
  { value: '4:5', w: 14, h: 18 },
  { value: '3:2', w: 18, h: 12 },
  { value: '16:9', w: 20, h: 11 },
  { value: '9:16', w: 11, h: 20 },
]

const dimensions: Record<Ratio, { width: number; height: number }> = {
  '1:1': { width: 1024, height: 1024 },
  '4:5': { width: 896, height: 1120 },
  '3:2': { width: 1024, height: 683 },
  '16:9': { width: 1024, height: 576 },
  '9:16': { width: 576, height: 1024 },
}

const styles = [
  { name: 'None', suffix: '', negative: '' },
  {
    name: 'Cinematic',
    suffix: 'cinematic lighting, 35mm film grain, wide composition',
    negative: 'flat lighting, snapshot',
  },
  {
    name: 'Analog',
    suffix: 'analog film photograph, natural grain, soft contrast',
    negative: 'digital sharpness, plastic skin',
  },
  {
    name: 'Editorial',
    suffix: 'editorial photography, soft directional light, quiet composition',
    negative: 'clutter, harsh flash',
  },
  {
    name: 'Fine art',
    suffix: 'fine art photography, gallery print, subtle texture',
    negative: 'snapshot, oversaturated',
  },
  {
    name: 'Natural',
    suffix: 'natural light, documentary photography, muted palette',
    negative: 'oversaturated, studio flash',
  },
] as const

const examplePrompts = [
  'A lighthouse in fog, 35mm film, amber light',
  'A ceramic vase on linen, soft window light',
  'A rain-soaked city at night, neon reflections',
  'An astronaut in a wildflower field, golden hour',
]

const negativeChips = ['text', 'watermark', 'blurry', 'extra fingers', 'low contrast']

const promptImageMap: Array<{ keywords: string[]; id: string }> = [
  { keywords: ['ceramic', 'vase', 'linen', 'still life', 'pottery'], id: 'linen-still-life' },
  { keywords: ['ramen', 'food', 'bowl', 'coffee', 'supper'], id: 'midnight-ramen' },
  { keywords: ['lighthouse', 'coast', 'ocean', 'sea', 'dusk', 'fog'], id: 'nocturne' },
  { keywords: ['portrait', 'woman', 'man', 'face', 'person', 'model'], id: 'window-light' },
  { keywords: ['city', 'street', 'rain', 'neon', 'urban'], id: 'rain-city' },
  { keywords: ['ink', 'abstract', 'marble', 'water'], id: 'ink-study' },
  { keywords: ['fox', 'snow', 'wildlife', 'animal'], id: 'winter-fox' },
  { keywords: ['architecture', 'concrete', 'building', 'stair'], id: 'concrete-curve' },
  { keywords: ['dancer', 'dance', 'motion', 'fabric'], id: 'amber-motion' },
  { keywords: ['desert', 'van', 'car', 'road', 'americana'], id: 'desert-runner' },
  { keywords: ['mountain', 'cloud', 'peak', 'landscape', 'sky'], id: 'above-the-clouds' },
  { keywords: ['forest', 'tree', 'woods', 'pine'], id: 'forest-light' },
]

function imagesForPrompt(text: string, seed: number, count: number) {
  const lower = text.toLowerCase()
  const match = promptImageMap.find((entry) =>
    entry.keywords.some((keyword) => lower.includes(keyword)),
  )
  const primary = match ? showcaseImages.find((image) => image.id === match.id) : undefined

  return Array.from({ length: count }, (_, index) => {
    if (index === 0 && primary) return primary
    return showcaseImages[(seed + index * 3) % showcaseImages.length]!
  })
}

function ratioCss(ratio: Ratio): string {
  return ratio.replace(':', ' / ')
}

function displayDimensions(ratio: Ratio, resolution: Resolution) {
  const base = dimensions[ratio]
  if (resolution === '1024') return base
  return { width: Math.round(base.width / 2), height: Math.round(base.height / 2) }
}

function ProgressSteps({
  status,
  currentStep,
  totalSteps,
}: {
  status: GenerationStatus
  currentStep: number
  totalSteps: number
}) {
  const steps = [
    'Queueing GPU',
    status === 'running' ? `Denoising (${currentStep}/${totalSteps})` : 'Denoising latents',
    'VAE decode',
  ]
  const active = status === 'queued' ? 0 : status === 'running' ? 1 : 2

  return (
    <ol className="grid gap-2 sm:grid-cols-3">
      {steps.map((step, index) => {
        const complete = index < active
        const current = index === active
        return (
          <li
            key={step}
            className={cn(
              'flex items-center gap-2.5 rounded-sm border px-3 py-2 text-xs',
              current
                ? 'border-safelight/35 bg-safelight/10 text-safelight'
                : complete
                  ? 'border-success/25 bg-success/5 text-success'
                  : 'border-line bg-ink/30 text-subtle',
            )}
          >
            <span
              className={cn(
                'grid size-5 place-items-center rounded-full border text-[10px]',
                current
                  ? 'border-safelight/40 text-safelight'
                  : complete
                    ? 'border-success/30 text-success'
                    : 'border-line text-subtle',
              )}
            >
              {complete ? <CheckIcon className="size-3" /> : String(index + 1)}
            </span>
            {step}
          </li>
        )
      })}
    </ol>
  )
}

export function GeneratorPage() {
  const [searchParams] = useSearchParams()
  const { showToast } = useToast()

  const queryPrompt = searchParams.get('prompt')
  const [prevQueryPrompt, setPrevQueryPrompt] = useState(queryPrompt)
  const [prompt, setPrompt] = useState(() => queryPrompt ?? '')
  const [sessionHistory, setSessionHistory] = useState<Array<GeneratedAsset | ShowcaseImage>>(() =>
    showcaseImages.slice(0, 7),
  )
  const [promptError, setPromptError] = useState<string | null>(null)
  const [negativePrompt, setNegativePrompt] = useState('')
  const [negativeOpen, setNegativeOpen] = useState(false)
  const [model, setModel] = useState<ModelId>('flux-pro')
  const [style, setStyle] = useState<string>('Cinematic')
  const [ratio, setRatio] = useState<Ratio>('4:5')
  const [resolution, setResolution] = useState<Resolution>('1024')
  const [count, setCount] = useState<'1' | '2' | '4'>('1')
  const [steps, setSteps] = useState(28)
  const [guidance, setGuidance] = useState(7.5)
  const [denoisingStep, setDenoisingStep] = useState(0)
  const [advancedOpen, setAdvancedOpen] = useState(false)
  const [randomSeed, setRandomSeed] = useState(true)
  const [seedInput, setSeedInput] = useState('')
  const [seed, setSeed] = useState(481209)
  const [status, setStatus] = useState<GenerationStatus>('idle')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const [generatedImages, setGeneratedImages] = useState<GeneratedAsset[]>([])
  const [elapsed, setElapsed] = useState(0)
  const [startedAt, setStartedAt] = useState(0)
  const [lightbox, setLightbox] = useState<number | null>(null)
  const timers = useRef<number[]>([])
  const activeRunId = useRef(0)
  const canvasRef = useRef<HTMLElement>(null)

  if (queryPrompt !== prevQueryPrompt) {
    setPrevQueryPrompt(queryPrompt)
    if (queryPrompt) setPrompt(queryPrompt)
  }

  useEffect(() => {
    return () => {
      timers.current.forEach((timer) => window.clearTimeout(timer))
    }
  }, [])

  useEffect(() => {
    if (status !== 'queued' && status !== 'running' && status !== 'finishing') return
    const id = window.setInterval(() => {
      const ms = Date.now() - startedAt
      setElapsed(Math.max(0, Math.floor(ms / 1000)))
      if (status === 'running') {
        const progress = Math.min(1, Math.max(0, (ms - 700) / 1700))
        setDenoisingStep(Math.max(1, Math.round(progress * steps)))
      } else if (status === 'finishing') {
        setDenoisingStep(steps)
      }
    }, 100)
    return () => window.clearInterval(id)
  }, [status, startedAt, steps])

  const selectedModel = models.find((item) => item.id === model) ?? models[0]!
  const perImage = Math.max(
    1,
    Math.round((resolution === '512' ? 1 : 2) * selectedModel.multiplier),
  )
  const totalCredits = perImage * Number(count)
  const availableCredits = 10
  const insufficient = totalCredits > availableCredits
  const selectedStyle = styles.find((item) => item.name === style) ?? styles[0]
  const dims = displayDimensions(ratio, resolution)
  const isWorking = status === 'queued' || status === 'running' || status === 'finishing'

  const resultImages = useMemo(() => {
    if (generatedImages.length > 0) return generatedImages
    return imagesForPrompt(prompt, seed, Number(count))
  }, [generatedImages, prompt, seed, count])

  function toggleNegative(chip: string) {
    setNegativePrompt((current) => {
      const parts = current
        .split(',')
        .map((part) => part.trim())
        .filter(Boolean)
      if (parts.includes(chip)) {
        return parts.filter((part) => part !== chip).join(', ')
      }
      return [...parts, chip].join(', ')
    })
  }

  async function startGeneration(nextSeed?: number) {
    const trimmed = prompt.trim()
    if (!trimmed) {
      setPromptError('Write a prompt before generating.')
      return
    }
    if (insufficient) return

    setPromptError(null)
    setErrorMessage(null)
    timers.current.forEach((timer) => window.clearTimeout(timer))

    const chosenSeed =
      nextSeed ??
      (randomSeed
        ? Math.floor(Math.random() * 900000) + 1000
        : Number(seedInput) || 42)

    const runId = ++activeRunId.current
    const fullPrompt = selectedStyle.suffix
      ? `${trimmed}, ${selectedStyle.suffix}`
      : trimmed

    setSeed(chosenSeed)
    setElapsed(0)
    setDenoisingStep(0)
    setStartedAt(Date.now())
    setStatus('queued')

    if (window.innerWidth < 1024) {
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      canvasRef.current?.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
    }

    const stageTimer = window.setTimeout(() => {
      if (activeRunId.current === runId) setStatus('running')
    }, 350)
    timers.current = [stageTimer]

    try {
      const combinedNegative = [negativePrompt.trim(), selectedStyle.negative]
        .filter(Boolean)
        .join(', ')

      const assets = await generateImageBatch({
        model,
        prompt: fullPrompt,
        negativePrompt: combinedNegative || undefined,
        width: dims.width,
        height: dims.height,
        count: Number(count),
        steps,
        guidance,
        baseSeed: chosenSeed,
      })

      if (activeRunId.current !== runId) return
      window.clearTimeout(stageTimer)
      setStatus('finishing')
      setGeneratedImages(assets)
      setSessionHistory((prev) => [...assets, ...prev].slice(0, 12))

      const finishTimer = window.setTimeout(() => {
        if (activeRunId.current === runId) setStatus('succeeded')
      }, 220)
      timers.current = [finishTimer]
    } catch (err) {
      if (activeRunId.current !== runId) return
      window.clearTimeout(stageTimer)
      setErrorMessage(err instanceof Error ? err.message : 'Inference request failed.')
      setStatus('failed')
    }
  }

  function enhancePrompt() {
    const base = prompt.trim()
    if (!base) {
      setPrompt('A lone lighthouse in dense coastal fog, volumetric amber beam, 35mm anamorphic lens, intricate mist detail, 8k')
      setPromptError(null)
      return
    }
    if (!base.toLowerCase().includes('volumetric') && !base.toLowerCase().includes('8k')) {
      setPrompt(`${base}, volumetric lighting, crisp focus, rich micro-texture, 35mm lens`)
      showToast('Prompt enhanced with lighting & lens details', 'success')
    }
  }

  function regenerate() {
    startGeneration(Math.floor(Math.random() * 900000) + 1000)
  }

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(prompt)
      showToast('Prompt copied', 'success')
    } catch {
      showToast('Could not copy the prompt. Select it and copy manually.', 'danger')
    }
  }

  async function downloadImage(src: string, filename = `imagineai-${seed}.png`) {
    if (src.startsWith('data:')) {
      const exported = await cropDataUrlToAspectRatio(src, dims.width, dims.height)
      const link = document.createElement('a')
      link.href = exported
      link.download = filename
      document.body.appendChild(link)
      link.click()
      link.remove()
      showToast(`Downloaded ${dims.width}×${dims.height} image`, 'success')
      return
    }
    window.open(src, '_blank', 'noopener,noreferrer')
    showToast('Opening the full-size image', 'success')
  }

  function downloadAll() {
    resultImages.forEach((image, index) => {
      void downloadImage(image.src, `imagineai-${seed}-${index + 1}.png`)
    })
  }

  function startNew() {
    setStatus('idle')
    setPrompt('')
    setNegativePrompt('')
    setElapsed(0)
  }

  const lightboxImage = lightbox === null ? null : resultImages[lightbox]

  return (
    <div className="container-studio py-6 sm:py-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2">
            <Badge tone="neural" className="font-mono">Text-to-Image</Badge>
            <span className="font-mono text-[11px] text-subtle">Diffusion v4.1</span>
          </div>
          <h1 className="font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-none tracking-tight text-paper">
            AI Image Studio
          </h1>
          <p className="max-w-xl text-sm leading-relaxed text-muted">
            Compose a prompt, select a diffusion model, and tune guidance, steps, and seed.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link to="/pricing" className={buttonClassName({ size: 'sm', variant: 'secondary' })}>
            Upgrade
          </Link>
        </div>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-[minmax(0,420px)_minmax(0,1fr)] xl:grid-cols-[minmax(0,450px)_minmax(0,1fr)]">
        <section
          aria-label="Generation controls"
          className="flex flex-col overflow-hidden rounded-lg border border-line bg-surface/80"
        >
          <div className="flex flex-col gap-6 p-5 sm:p-6">
            <div className="flex flex-col gap-3">
              <Textarea
                label="Prompt"
                value={prompt}
                maxLength={1000}
                showCount
                rows={4}
                placeholder="Describe subject, lighting, camera lens, and mood..."
                hint="Name the subject, lighting, and atmosphere."
                error={promptError ?? undefined}
                onChange={(event) => {
                  setPrompt(event.target.value)
                  if (promptError) setPromptError(null)
                }}
                onKeyDown={(event) => {
                  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
                    event.preventDefault()
                    startGeneration()
                  }
                }}
              />
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={enhancePrompt}
                  className="inline-flex items-center gap-1.5 rounded-full border border-safelight/40 bg-safelight/12 px-2.5 py-1 font-mono text-[11px] text-safelight-hover transition-colors hover:bg-safelight/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight"
                >
                  <SparkIcon className="size-3" />
                  Enhance
                </button>
                {examplePrompts.map((example) => (
                  <button
                    key={example}
                    type="button"
                    onClick={() => {
                      setPrompt(example)
                      setPromptError(null)
                    }}
                    className="rounded-full border border-line bg-ink/40 px-2.5 py-1 text-[11px] text-muted transition-colors hover:border-line-strong hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight"
                  >
                    {example}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-md border border-line bg-ink/25">
              <button
                type="button"
                aria-expanded={negativeOpen}
                onClick={() => setNegativeOpen((current) => !current)}
                className="flex w-full items-center justify-between gap-3 px-3.5 py-3 text-left text-sm text-paper transition-colors hover:text-safelight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight"
              >
                <span className="flex items-center gap-2">
                  Negative prompt
                  {negativePrompt ? (
                    <Badge tone="neutral" className="px-2 py-0 text-[10px]">
                      {negativePrompt.split(',').filter(Boolean).length}
                    </Badge>
                  ) : null}
                </span>
                <ChevronDownIcon
                  className={cn(
                    'size-4 text-subtle transition-transform duration-200',
                    negativeOpen ? 'rotate-180' : undefined,
                  )}
                />
              </button>
              <div
                className={cn(
                  'grid transition-[grid-template-rows] duration-200 ease-out',
                  negativeOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                )}
              >
                <div className="overflow-hidden">
                  <div className="flex flex-col gap-3 border-t border-line p-3.5">
                    <Textarea
                      label="Keep out"
                      value={negativePrompt}
                      maxLength={1000}
                      showCount
                      rows={2}
                      placeholder="text, watermark, blurry"
                      containerClassName="gap-1"
                      onChange={(event) => setNegativePrompt(event.target.value)}
                    />
                    <div className="flex flex-wrap gap-1.5">
                      {negativeChips.map((chip) => {
                        const active = negativePrompt
                          .split(',')
                          .map((part) => part.trim())
                          .includes(chip)
                        return (
                          <button
                            key={chip}
                            type="button"
                            onClick={() => toggleNegative(chip)}
                            aria-pressed={active}
                            className={cn(
                              'rounded-full border px-2.5 py-1 text-[11px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight',
                              active
                                ? 'border-safelight/40 bg-safelight/10 text-safelight'
                                : 'border-line bg-ink/40 text-muted hover:text-paper',
                            )}
                          >
                            {chip}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <Select
              label="Model"
              value={model}
              onChange={(event) => setModel(event.target.value as ModelId)}
              hint={`${selectedModel.name} · ${selectedModel.speed} avg inference`}
            >
              {models.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.name} ({item.tag}) · {Math.max(1, Math.round((resolution === '512' ? 1 : 2) * item.multiplier))} cr
                </option>
              ))}
            </Select>

            <div className="flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-sm font-medium text-paper">Style</span>
                <span className="text-xs text-subtle">Adds words to the prompt</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {styles.map((item, index) => {
                  const selected = item.name === style
                  return (
                    <button
                      key={item.name}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => setStyle(item.name)}
                      className={cn(
                        'group flex items-center gap-2 rounded-sm border p-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight',
                        selected
                          ? 'border-safelight/50 bg-safelight/10'
                          : 'border-line bg-ink/30 hover:border-line-strong',
                      )}
                    >
                      {item.name === 'None' ? (
                        <span className="grid size-8 shrink-0 place-items-center rounded-xs border border-line bg-ink/60 text-subtle">
                          <ApertureIcon className="size-4" />
                        </span>
                      ) : (
                        <span className="size-8 shrink-0 overflow-hidden rounded-xs border border-line">
                          <SafeImage
                            src={showcaseImages[index % showcaseImages.length]!.src}
                            alt=""
                            className="h-full w-full object-cover"
                          />
                        </span>
                      )}
                      <span
                        className={cn(
                          'truncate text-xs',
                          selected ? 'text-safelight' : 'text-muted',
                        )}
                      >
                        {item.name}
                      </span>
                    </button>
                  )
                })}
              </div>
              {selectedStyle.suffix ? (
                <p className="rounded-xs border border-line bg-ink/30 px-2.5 py-2 text-[11px] leading-relaxed text-subtle">
                  <span className="text-muted">Style adds:</span> {selectedStyle.suffix}
                </p>
              ) : null}
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-sm font-medium text-paper">Aspect ratio</span>
                <span className="font-mono text-[11px] text-subtle">
                  {dims.width} × {dims.height}
                </span>
              </div>
              <div className="grid grid-cols-5 gap-1.5" role="radiogroup" aria-label="Aspect ratio">
                {ratioMeta.map((item) => {
                  const active = ratio === item.value
                  return (
                    <button
                      key={item.value}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setRatio(item.value)}
                      className={cn(
                        'flex flex-col items-center justify-center gap-1.5 rounded-sm border py-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight',
                        active
                          ? 'border-safelight/60 bg-safelight/15 text-paper'
                          : 'border-line bg-ink/40 text-muted hover:border-line-strong hover:text-paper',
                      )}
                    >
                      <span
                        className={cn(
                          'rounded-[2px] border',
                          active ? 'border-neural bg-neural/20' : 'border-subtle/60 bg-surface',
                        )}
                        style={{ width: `${item.w}px`, height: `${item.h}px` }}
                        aria-hidden="true"
                      />
                      <span className="font-mono text-[11px]">{item.value}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium text-paper">Resolution</span>
              <SegmentedControl
                label="Resolution"
                options={[
                  { value: '512', label: '512 · 1 credit' },
                  { value: '1024', label: '1024 · 2 credits' },
                ]}
                value={resolution}
                onChange={(value) => setResolution(value as Resolution)}
                size="sm"
              />
            </div>

            <div className="flex flex-col gap-2">
              <span className="text-sm font-medium text-paper">Images</span>
              <SegmentedControl
                label="Image count"
                options={[
                  { value: '1', label: '1' },
                  { value: '2', label: '2' },
                  { value: '4', label: '4' },
                ]}
                value={count}
                onChange={(value) => setCount(value as '1' | '2' | '4')}
                size="sm"
              />
            </div>

            <div className="rounded-md border border-line bg-ink/25">
              <button
                type="button"
                aria-expanded={advancedOpen}
                onClick={() => setAdvancedOpen((current) => !current)}
                className="flex w-full items-center justify-between gap-3 px-3.5 py-3 text-left text-sm text-paper transition-colors hover:text-safelight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight"
              >
                Advanced
                <ChevronDownIcon
                  className={cn(
                    'size-4 text-subtle transition-transform duration-200',
                    advancedOpen ? 'rotate-180' : undefined,
                  )}
                />
              </button>
              <div
                className={cn(
                  'grid transition-[grid-template-rows] duration-200 ease-out',
                  advancedOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                )}
              >
                <div className="overflow-hidden">
                  <div className="flex flex-col gap-4 border-t border-line p-3.5">
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <label htmlFor="inference-steps" className="text-paper">
                          Inference steps
                        </label>
                        <span className="font-mono text-safelight-hover">{steps}</span>
                      </div>
                      <input
                        id="inference-steps"
                        type="range"
                        min={12}
                        max={50}
                        step={2}
                        value={steps}
                        onChange={(event) => setSteps(Number(event.target.value))}
                        className="w-full accent-[var(--safelight)]"
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <label htmlFor="guidance-scale" className="text-paper">
                          Guidance scale (CFG)
                        </label>
                        <span className="font-mono text-safelight-hover">{guidance.toFixed(1)}</span>
                      </div>
                      <input
                        id="guidance-scale"
                        type="range"
                        min={1}
                        max={15}
                        step={0.5}
                        value={guidance}
                        onChange={(event) => setGuidance(Number(event.target.value))}
                        className="w-full accent-[var(--safelight)]"
                      />
                    </div>
                    <label className="flex items-center justify-between gap-3 text-sm text-muted">
                      Random seed each time
                      <input
                        type="checkbox"
                        checked={randomSeed}
                        onChange={(event) => setRandomSeed(event.target.checked)}
                        className="size-4 accent-[var(--safelight)]"
                      />
                    </label>
                    <label className="flex flex-col gap-1.5 text-sm text-paper">
                      Seed
                      <input
                        type="number"
                        inputMode="numeric"
                        value={seedInput}
                        disabled={randomSeed}
                        onChange={(event) => setSeedInput(event.target.value)}
                        placeholder={randomSeed ? 'Random' : '42'}
                        className="h-10 w-full rounded-sm border border-line bg-surface px-3 font-mono text-sm text-paper placeholder:text-subtle focus:border-safelight focus:outline-none focus:ring-2 focus:ring-safelight/25 disabled:opacity-45"
                      />
                    </label>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="sticky bottom-0 z-10 border-t border-line bg-surface p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="text-muted">
                {count} {Number(count) === 1 ? 'image' : 'images'} × {perImage}{' '}
                {perImage === 1 ? 'credit' : 'credits'}
              </span>
              <span className="tabular font-medium text-paper">{totalCredits} credits</span>
            </div>
            <div className="mt-1 flex items-center justify-between gap-3 text-[11px] text-subtle">
              <span>Available</span>
              <span className="tabular">10 credits</span>
            </div>

            {insufficient ? (
              <Alert tone="warning" className="mt-3" title="Not enough credits">
                You need {totalCredits} credits for this batch. The Free plan includes 10.
                <div className="mt-2">
                  <Link
                    to="/pricing"
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-warning underline-offset-4 hover:underline"
                  >
                    View plans
                    <ArrowRightIcon className="size-3.5" />
                  </Link>
                </div>
              </Alert>
            ) : null}

            <Button
              className="mt-3 w-full"
              size="lg"
              onClick={() => startGeneration()}
              isLoading={isWorking}
              disabled={insufficient || isWorking}
            >
              <SparkIcon className="size-4" />
              {isWorking
                ? `Denoising (${denoisingStep}/${steps})…`
                : `Generate ${count} ${Number(count) === 1 ? 'image' : 'images'} · ${totalCredits} cr`}
            </Button>
            <p className="mt-2 text-center text-[11px] text-subtle">
              <kbd className="rounded-xs border border-line px-1 py-0.5 text-[10px]">Ctrl</kbd> +{' '}
              <kbd className="rounded-xs border border-line px-1 py-0.5 text-[10px]">Enter</kbd> to
              generate
            </p>
          </div>
        </section>

        <section
          ref={canvasRef}
          aria-label="Canvas"
          className="scroll-mt-20 flex min-h-[460px] flex-col overflow-hidden rounded-lg border border-line bg-surface/40 lg:min-h-[560px]"
        >
          <div className="flex items-center justify-between gap-3 border-b border-line bg-surface/90 px-5 py-3">
            <div className="flex items-center gap-2 font-mono text-xs text-muted">
              <span
                className={cn(
                  'size-2 rounded-full',
                  status === 'failed'
                    ? 'bg-danger'
                    : status === 'succeeded'
                      ? 'bg-success'
                      : isWorking
                        ? 'animate-pulse bg-neural'
                        : 'bg-subtle',
                )}
                aria-hidden="true"
              />
              {status === 'idle'
                ? 'Canvas ready'
                : status === 'queued'
                  ? 'Queued on GPU'
                  : status === 'running'
                    ? `Denoising step ${denoisingStep}/${steps}`
                    : status === 'finishing'
                      ? 'VAE decoding'
                      : status === 'succeeded'
                        ? 'Generation complete'
                        : 'Interrupted'}
            </div>
            <p className="font-mono text-[11px] text-subtle">
              {selectedModel.name} · {ratio} · {resolution}px · CFG {guidance.toFixed(1)}
            </p>
          </div>

          <div className="flex-1 p-5 sm:p-6" aria-live="polite" aria-busy={isWorking}>
            {status === 'idle' ? (
              <div className="flex min-h-[380px] flex-col items-center justify-center gap-4 rounded-md border border-dashed border-line bg-ink/30 p-6 text-center">
                <span className="grid size-16 place-items-center rounded-full border border-safelight/25 bg-safelight/5 text-safelight">
                  <ApertureIcon className="size-7" />
                </span>
                <div className="flex max-w-sm flex-col gap-1.5">
                  <h2 className="font-display text-2xl font-medium text-paper">
                    Your canvas is waiting.
                  </h2>
                  <p className="text-sm leading-relaxed text-muted">
                    Write a prompt on the left, or start from one of these.
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-2">
                  {examplePrompts.map((example) => (
                    <button
                      key={example}
                      type="button"
                      onClick={() => {
                        setPrompt(example)
                        setPromptError(null)
                      }}
                      className="rounded-full border border-line bg-surface/60 px-3 py-1.5 text-xs text-muted transition-colors hover:border-line-strong hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight"
                    >
                      {example}
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {isWorking ? (
              <div className="flex flex-col gap-5">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex flex-col gap-1">
                    <h2 className="font-display text-2xl font-semibold text-paper">
                      {status === 'queued'
                        ? 'Allocating GPU worker…'
                        : status === 'running'
                          ? 'Denoising latent space…'
                          : 'Decoding & refining output…'}
                    </h2>
                    <p className="flex items-center gap-1.5 font-mono text-xs text-muted">
                      <ClockIcon className="size-3.5 text-neural" />
                      {elapsed}s elapsed · {steps} steps · CFG {guidance.toFixed(1)}
                    </p>
                  </div>
                  <Badge tone="neural" className="font-mono">
                    {status === 'queued'
                      ? '0%'
                      : status === 'running'
                        ? `${Math.round((denoisingStep / steps) * 90)}%`
                        : '96%'}
                  </Badge>
                </div>

                <div className="h-1.5 overflow-hidden rounded-full bg-raised">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-safelight to-neural transition-all duration-150"
                    style={{
                      width:
                        status === 'queued'
                          ? '8%'
                          : status === 'running'
                            ? `${Math.max(12, Math.round((denoisingStep / steps) * 90))}%`
                            : '96%',
                    }}
                  />
                </div>

                <ProgressSteps status={status} currentStep={denoisingStep} totalSteps={steps} />

                <div
                  className={cn(
                    'grid gap-3',
                    Number(count) === 1 ? 'grid-cols-1' : 'grid-cols-2',
                  )}
                >
                  {Array.from({ length: Number(count) }).map((_, index) => (
                    <div
                      key={index}
                      style={{ aspectRatio: ratioCss(ratio) }}
                      className="relative overflow-hidden rounded-md border border-line bg-surface/60"
                    >
                      <div className="animate-shimmer absolute inset-0" />
                      <span className="absolute left-3 top-3 text-[10px] tabular text-subtle">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="absolute inset-0 grid place-items-center text-subtle">
                        <ApertureIcon className="size-6 opacity-40" />
                      </span>
                    </div>
                  ))}
                </div>

                <p className="font-mono text-[11px] leading-relaxed text-muted">
                  Latent tensors are sampled across {steps} diffusion steps with seed {seed}.
                </p>
              </div>
            ) : null}

            {status === 'succeeded' ? (
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <h2 className="font-display text-2xl font-semibold text-paper">Generated output</h2>
                  <p className="font-mono text-xs text-subtle">
                    {selectedModel.name} · {style} · {ratio} · {dims.width}×{dims.height} · steps {steps} · CFG {guidance.toFixed(1)} · seed {seed}
                  </p>
                </div>

                <div
                  className={cn(
                    'grid gap-3',
                    Number(count) === 1 ? 'grid-cols-1' : 'grid-cols-2',
                  )}
                >
                  {resultImages.map((image, index) => (
                    <button
                      key={`${image.id}-${index}`}
                      type="button"
                      onClick={() => setLightbox(index)}
                      className="group relative overflow-hidden rounded-md border border-line bg-ink-deep text-left transition-colors hover:border-line-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight"
                    >
                      <div style={{ aspectRatio: ratioCss(ratio) }}>
                        <SafeImage
                          src={image.src}
                          alt={`${prompt} — image ${index + 1}`}
                          className="latent-reveal h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.015]"
                        />
                      </div>
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-deep/80 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-3 opacity-0 transition-opacity group-hover:opacity-100">
                        <span className="text-xs text-paper">Open full size</span>
                        <span className="text-[10px] tabular text-paper/60">
                          {String(index + 1).padStart(2, '0')}
                        </span>
                      </div>
                    </button>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2 border-t border-line pt-4">
                  <Button variant="secondary" size="sm" onClick={downloadAll}>
                    <DownloadIcon className="size-4" />
                    Download all
                  </Button>
                  <Button size="sm" onClick={regenerate}>
                    <RefreshIcon className="size-4" />
                    Regenerate
                  </Button>
                  <Button variant="ghost" size="sm" onClick={() => void copyPrompt()}>
                    <CopyIcon className="size-4" />
                    Copy prompt
                  </Button>
                  <Button variant="ghost" size="sm" onClick={startNew}>
                    Start new
                  </Button>
                  <span className="ml-auto text-xs text-subtle">{totalCredits} credits used</span>
                </div>
              </div>
            ) : null}

            {status === 'failed' ? (
              <div className="flex min-h-[380px] flex-col justify-center gap-4">
                <Alert tone="danger" title="Generation failed">
                  {errorMessage ??
                    'Something went wrong on the GPU worker. Your credits were not deducted, and your prompt and parameters remain intact.'}
                  <div className="mt-3 flex flex-wrap gap-2">
                    <Button size="sm" onClick={regenerate}>
                      Retry generation
                    </Button>
                    <Button variant="secondary" size="sm" onClick={() => setStatus('idle')}>
                      Back to canvas
                    </Button>
                  </div>
                </Alert>
                <p className="font-mono text-[11px] leading-relaxed text-subtle">
                  Powered by Cloudflare Workers AI (@cf/black-forest-labs/flux-1-schnell). Set
                  CLOUDFLARE_ACCOUNT_ID and CLOUDFLARE_API_TOKEN in .env.local for local dev.
                </p>
              </div>
            ) : null}
          </div>

          <div id="recent" className="scroll-mt-20 border-t border-line p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs text-subtle">Recent outputs</p>
              <Link
                to="/explore"
                className="text-xs text-muted transition-colors hover:text-paper"
              >
                Open Explore
              </Link>
            </div>
            <div className="no-scrollbar scroll-fade-x mt-3 flex gap-2 overflow-x-auto scroll-smooth">
              {sessionHistory.map((image) =>
                'isGenerated' in image ? (
                  <button
                    key={image.id}
                    type="button"
                    onClick={() => {
                      setGeneratedImages([image])
                      setStatus('succeeded')
                      setLightbox(0)
                    }}
                    className="group relative size-16 shrink-0 overflow-hidden rounded-xs border border-safelight/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight"
                    aria-label={`Preview ${image.title}`}
                  >
                    <SafeImage
                      src={image.src}
                      alt={image.title}
                      className="h-full w-full object-cover transition-transform group-hover:scale-105"
                    />
                  </button>
                ) : (
                  <Link
                    key={image.id}
                    to={`/image/${image.id}`}
                    className="group relative size-16 shrink-0 overflow-hidden rounded-xs border border-line focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight"
                    aria-label={`Open ${image.title}`}
                  >
                    <SafeImage
                      src={image.src}
                      alt={image.title}
                      className="h-full w-full object-cover transition-transform group-hover:scale-105"
                    />
                  </Link>
                ),
              )}
            </div>
          </div>
        </section>
      </div>

      <Modal
        open={lightbox !== null}
        onClose={() => setLightbox(null)}
        title={lightboxImage?.title ?? 'Image'}
        description={
          lightboxImage
            ? `${selectedModel.name} · ${ratio} · ${dims.width}×${dims.height} · steps ${steps} · seed ${seed}`
            : undefined
        }
        size="lg"
        footer={
          lightboxImage ? (
            <>
              <Button variant="secondary" onClick={() => setLightbox(null)}>
                Close
              </Button>
              <Button onClick={() => downloadImage(lightboxImage.src)}>
                <DownloadIcon className="size-4" />
                Download
              </Button>
            </>
          ) : undefined
        }
      >
        {lightboxImage ? (
          <div className="flex flex-col gap-4">
            <div className="overflow-hidden rounded-md border border-line bg-ink-deep">
              <SafeImage
                src={lightboxImage.src}
                alt={`${prompt} — full size`}
                className="max-h-[58vh] w-full object-contain"
              />
            </div>
            <div className="flex flex-col gap-2 rounded-sm border border-line bg-ink/40 p-3">
              <p className="text-sm leading-relaxed text-paper">{prompt}</p>
              {negativePrompt ? (
                <p className="text-xs text-subtle">Negative: {negativePrompt}</p>
              ) : null}
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" onClick={() => void copyPrompt()}>
                <CopyIcon className="size-4" />
                Copy prompt
              </Button>
              <Button variant="ghost" size="sm" onClick={regenerate}>
                <RefreshIcon className="size-4" />
                Regenerate
              </Button>
              <span className="ml-auto inline-flex items-center gap-1.5 text-xs text-subtle">
                <LockIcon className="size-3.5" />
                Private by default
              </span>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  )
}
