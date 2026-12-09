import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'

import { ImageCard } from '@/components/marketing/ImageCard'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { buttonClassName } from '@/components/ui/buttonStyles'
import { EmptyState } from '@/components/ui/EmptyState'
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  ExternalLinkIcon,
  ImageIcon,
  LockIcon,
  RefreshIcon,
  SparkIcon,
} from '@/components/ui/Icons'
import { SafeImage } from '@/components/ui/SafeImage'
import { useToast } from '@/components/ui/toastContext'
import { getShowcaseImage, showcaseImages } from '@/data/showcase'
import { cn } from '@/lib/cn'
import { formatDate } from '@/lib/format'

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-line py-2.5 last:border-b-0">
      <dt className="text-xs text-subtle">{label}</dt>
      <dd className="text-right font-mono text-xs text-paper">{value}</dd>
    </div>
  )
}

export function ImageDetailsPage() {
  const { id } = useParams<{ id: string }>()
  const image = id ? getShowcaseImage(id) : undefined
  const { showToast } = useToast()
  const [copied, setCopied] = useState(false)

  if (!image) {
    return (
      <div className="container-marketing py-20 sm:py-28">
        <EmptyState
          icon={<ImageIcon className="size-7" />}
          title="This frame is not in the gallery."
          description="The image may have been removed, or the link may be incomplete. The gallery still has plenty to look at."
          action={
            <div className="flex flex-wrap justify-center gap-2">
              <Link to="/explore" className={buttonClassName({ size: 'sm' })}>
                Back to Explore
              </Link>
              <Link to="/generate" className={buttonClassName({ size: 'sm', variant: 'secondary' })}>
                Open the studio
              </Link>
            </div>
          }
        />
      </div>
    )
  }

  const related = showcaseImages.filter((item) => item.id !== image.id).slice(0, 4)
  const frame = image

  async function copyPrompt() {
    try {
      await navigator.clipboard.writeText(frame.prompt)
      setCopied(true)
      showToast('Prompt copied', 'success')
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      showToast('Could not copy the prompt. Select it and copy manually.', 'danger')
    }
  }

  async function copySeed() {
    try {
      await navigator.clipboard.writeText(String(frame.seed))
      showToast('Seed copied', 'success')
    } catch {
      showToast('Could not copy the seed.', 'danger')
    }
  }

  function download() {
    window.open(frame.src, '_blank', 'noopener,noreferrer')
    showToast('Opening the full-size image', 'success')
  }

  return (
    <>
      <div className="border-b border-line">
        <div className="container-marketing flex flex-wrap items-center justify-between gap-3 py-4">
          <Link
            to="/explore"
            className="inline-flex items-center gap-1.5 rounded-sm text-sm text-muted transition-colors hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight"
          >
            <ArrowLeftIcon className="size-4" />
            Back to Explore
          </Link>
          <div className="flex items-center gap-1.5 text-xs text-subtle">
            <Link to="/" className="transition-colors hover:text-paper">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link to="/explore" className="transition-colors hover:text-paper">
              Explore
            </Link>
            <span aria-hidden="true">/</span>
            <span className="max-w-[14rem] truncate text-muted">{image.title}</span>
          </div>
        </div>
      </div>

      <section className="container-marketing py-8 sm:py-12">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start">
          <div className="flex flex-col gap-4">
            <div className="image-frame bg-ink-deep">
              <SafeImage
                src={image.src}
                alt={image.prompt}
                fetchPriority="high"
                className="max-h-[72vh] w-full object-contain"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-2">
                <Badge tone="accent">{image.style}</Badge>
                <Badge tone="neutral">{image.ratio}</Badge>
                <Badge tone="outline">{image.model} model</Badge>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button variant="secondary" size="sm" onClick={() => void copyPrompt()}>
                  {copied ? <CheckIcon className="size-4" /> : <CopyIcon className="size-4" />}
                  {copied ? 'Copied' : 'Copy prompt'}
                </Button>
                <Button variant="secondary" size="sm" onClick={download}>
                  <DownloadIcon className="size-4" />
                  Download
                </Button>
                <Link
                  to={`/generate?prompt=${encodeURIComponent(image.prompt)}`}
                  className={buttonClassName({ size: 'sm' })}
                >
                  <RefreshIcon className="size-4" />
                  Remix in studio
                </Link>
              </div>
            </div>
          </div>

          <aside className="flex flex-col gap-5 lg:sticky lg:top-24">
            <div className="flex flex-col gap-3">
              <div className="flex items-center gap-2 font-mono text-xs text-subtle">
                <span>Output #{String(showcaseImages.findIndex((item) => item.id === image.id) + 1).padStart(2, '0')}</span>
                <span aria-hidden="true">·</span>
                <span>{formatDate(image.createdAt)}</span>
              </div>
              <h1 className="font-display text-[clamp(2.1rem,4vw,3.1rem)] font-bold leading-[1.02] tracking-tight text-paper">
                {image.title}
              </h1>
              <p className="text-sm leading-relaxed text-muted">
                Generated by {image.curator}. Full prompt and model parameters are listed below.
              </p>
            </div>

            <div className="rounded-lg border border-line bg-surface/80">
              <div className="flex items-center justify-between gap-3 border-b border-line px-4 py-3">
                <h2 className="text-sm font-medium text-paper">Prompt</h2>
                <button
                  type="button"
                  onClick={() => void copyPrompt()}
                  className="inline-flex items-center gap-1.5 rounded-xs text-xs text-muted transition-colors hover:text-safelight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight"
                >
                  <CopyIcon className="size-3.5" />
                  Copy
                </button>
              </div>
              <div className="px-4 py-4">
                <p className="text-sm leading-relaxed text-paper">{image.prompt}</p>
              </div>
              <div className="border-t border-line px-4 py-3">
                <p className="text-xs text-subtle">
                  <span className="text-muted">Negative:</span> {image.negativePrompt}
                </p>
              </div>
            </div>

            <div className="rounded-lg border border-line bg-surface/80 px-4 py-2">
              <div className="flex items-center justify-between gap-3 py-2">
                <h2 className="text-sm font-medium text-paper">Generation parameters</h2>
                <button
                  type="button"
                  onClick={() => void copySeed()}
                  className="inline-flex items-center gap-1.5 rounded-xs font-mono text-[11px] text-muted transition-colors hover:text-safelight-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight"
                >
                  <CopyIcon className="size-3" />
                  Copy seed
                </button>
              </div>
              <dl>
                <DetailRow label="Model" value={image.model} />
                <DetailRow label="Style" value={image.style} />
                <DetailRow label="Aspect ratio" value={image.ratio} />
                <DetailRow label="Resolution" value={`${image.width} × ${image.height}`} />
                <DetailRow label="Seed" value={String(image.seed)} />
                <DetailRow label="Cost" value={`${image.credits} credits`} />
              </dl>
            </div>

            <div className="flex items-start gap-2.5 rounded-md border border-line bg-ink/40 px-3.5 py-3">
              <LockIcon className="mt-0.5 size-4 shrink-0 text-safelight" />
              <p className="text-xs leading-relaxed text-muted">
                Gallery frames are published with the creator’s permission. Your own generations stay
                private unless you choose to share them.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={download}
                className="inline-flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight"
              >
                <ExternalLinkIcon className="size-3.5" />
                Open full size
              </button>
              <span className="text-xs text-subtle">·</span>
              <Link
                to="/pricing"
                className="inline-flex items-center gap-1.5 text-xs text-muted transition-colors hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight"
              >
                <SparkIcon className="size-3.5" />
                Get more credits
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="container-marketing py-12 sm:py-16">
          <div className="flex items-end justify-between gap-4">
            <div className="flex flex-col gap-1.5">
              <p className="font-mono text-xs uppercase tracking-wider text-subtle">More from the showcase</p>
              <h2 className="font-display text-2xl font-bold text-paper sm:text-3xl">
                Similar outputs
              </h2>
            </div>
            <Link
              to="/explore"
              className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-paper"
            >
              Explore all
              <ArrowRightIcon className="size-4" />
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((item, index) => (
              <div key={item.id} className={cn(index === 0 ? 'sm:col-span-2 sm:row-span-1' : undefined)}>
                <ImageCard image={item} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
