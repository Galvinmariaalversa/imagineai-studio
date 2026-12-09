import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { CtaBand } from '@/components/marketing/CtaBand'
import { Filmstrip } from '@/components/marketing/MasonryGrid'
import { ImageCard } from '@/components/marketing/ImageCard'
import { PlanCard } from '@/components/marketing/PlanCard'
import { PromptCard } from '@/components/marketing/PromptCard'
import { SectionHeading } from '@/components/marketing/SectionHeading'
import { AccordionItem } from '@/components/ui/Accordion'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { buttonClassName } from '@/components/ui/buttonStyles'
import {
  ArrowRightIcon,
  ApertureIcon,
  ClockIcon,
  CopyIcon,
  GridIcon,
  LockIcon,
  SlidersIcon,
  SparkIcon,
} from '@/components/ui/Icons'
import { SafeImage } from '@/components/ui/SafeImage'
import { Reveal } from '@/components/ui/Reveal'
import { faqCategories } from '@/data/faq'
import { plans } from '@/data/plans'
import { promptTemplates } from '@/data/prompts'
import { featuredImages, showcaseImages } from '@/data/showcase'

const styleChips = ['Cinematic', 'Analog', 'Editorial', 'Fine art', 'Natural']

function FeatureCard({
  title,
  description,
  children,
  className,
}: {
  title: string
  description: string
  children: React.ReactNode
  className?: string
}) {
  return (
    <article
      className={`flex flex-col gap-4 rounded-lg border border-line bg-surface/80 p-6 transition-colors hover:border-line-strong ${className ?? ''}`}
    >
      <div className="flex flex-col gap-1.5">
        <h3 className="text-lg font-semibold text-paper">{title}</h3>
        <p className="text-sm leading-relaxed text-muted">{description}</p>
      </div>
      <div className="mt-auto">{children}</div>
    </article>
  )
}

export function LandingPage() {
  const [prompt, setPrompt] = useState('')
  const navigate = useNavigate()

  function tryPrompt(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = prompt.trim()
    navigate(trimmed ? `/generate?prompt=${encodeURIComponent(trimmed)}` : '/generate')
  }

  return (
    <>
      <section className="safelight-glow relative overflow-hidden border-b border-line">
        <div className="container-marketing grid gap-10 py-12 sm:py-18 min-[900px]:grid-cols-[1.05fr_0.95fr] min-[900px]:items-center min-[900px]:py-24">
          <div className="flex flex-col gap-6 sm:gap-7">
            <p className="inline-flex w-fit items-center gap-2 rounded-full border border-line bg-surface px-3 py-1 font-mono text-xs text-muted">
              <span className="size-1.5 rounded-full bg-safelight" aria-hidden="true" />
              Imagine Flux 1.1 · 10 free credits
            </p>

            <h1 className="font-display text-[clamp(2.25rem,6vw,4.75rem)] font-bold leading-[0.98] tracking-tight text-paper">
              Turn language into neural imagery.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-muted sm:text-lg">
              A precision text-to-image studio built for creative control. Compose prompts, tune
              guidance and steps, and generate high-resolution frames in seconds.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              <Link to="/generate" className={buttonClassName({ size: 'lg' })}>
                Enter the studio
                <ArrowRightIcon className="size-4" />
              </Link>
              <Link
                to="/explore"
                className={buttonClassName({ size: 'lg', variant: 'secondary' })}
              >
                Explore the gallery
              </Link>
            </div>

            <form onSubmit={tryPrompt} className="flex flex-col gap-2 sm:flex-row">
              <label htmlFor="hero-prompt" className="sr-only">
                Try a prompt
              </label>
              <input
                id="hero-prompt"
                value={prompt}
                onChange={(event) => setPrompt(event.target.value)}
                placeholder="A lone lighthouse in fog, 35mm film, amber light"
                className="h-11 w-full flex-1 rounded-sm border border-line bg-surface px-4 text-sm text-paper placeholder:text-subtle transition-colors hover:border-line-strong focus:border-safelight focus:outline-none focus:ring-2 focus:ring-safelight/20"
              />
              <Button type="submit" size="lg">
                Try a prompt
              </Button>
            </form>

            <p className="text-xs text-subtle">
              No card required · Private by default · Prices in INR
            </p>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 items-start gap-3 sm:gap-4">
              <div className="col-span-2 self-stretch sm:col-span-1 sm:row-span-2 sm:h-full">
                <ImageCard image={showcaseImages[0]!} priority fill />
              </div>
              <ImageCard image={showcaseImages[1]!} />
              <ImageCard image={showcaseImages[2]!} />
            </div>
            <div className="glass-panel absolute -bottom-4 left-4 hidden items-center gap-3 rounded-md px-3.5 py-2.5 sm:flex">
              <ApertureIcon className="size-4 text-safelight" />
              <div className="flex flex-col font-mono">
                <span className="text-[11px] text-subtle">Flux 1.1 · 1024×1024 · 28 steps</span>
                <span className="text-xs text-paper">2 credits · 3.2s</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line py-12">
        <div className="container-marketing flex items-end justify-between gap-6">
          <div className="flex flex-col gap-1">
            <p className="font-mono text-xs uppercase tracking-wider text-muted">Live showcase</p>
            <h2 className="font-display text-2xl font-bold text-paper sm:text-3xl">
              Recent generations from the studio
            </h2>
          </div>
          <Link
            to="/explore"
            className="hidden items-center gap-1.5 text-sm text-muted transition-colors hover:text-paper sm:inline-flex"
          >
            View all
            <ArrowRightIcon className="size-4" />
          </Link>
        </div>
        <div className="container-marketing mt-6">
          <Filmstrip images={featuredImages} />
        </div>
      </section>

      <section className="section-pad border-b border-line">
        <div className="container-marketing">
          <SectionHeading
            title="Prompt. Configure. Generate."
            description="A streamlined diffusion workflow built for speed and precision—from initial prompt to high-resolution export."
          />
          <Reveal className="mt-10 grid gap-4 md:grid-cols-3">
            <article className="rounded-lg border border-line bg-surface/75 p-6">
              <span className="font-mono text-xs text-safelight">01</span>
              <h3 className="mt-3 text-lg font-semibold text-paper">Compose &amp; enhance</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Describe the subject, lighting, and lens. Use one-click prompt enhancement and negative
                constraints to steer the model.
              </p>
              <div className="mt-5 rounded-sm border border-line bg-ink/60 p-3">
                <p className="text-xs leading-relaxed text-muted">
                  A lone lighthouse in fog, 35mm film, amber light, quiet atmosphere
                </p>
                <div className="mt-3 flex items-center justify-between text-[10px] text-subtle">
                  <span>Prompt</span>
                  <span className="tabular">64 / 1000</span>
                </div>
              </div>
            </article>

            <article className="rounded-lg border border-line bg-surface/75 p-6">
              <span className="font-mono text-xs text-safelight">02</span>
              <h3 className="mt-3 text-lg font-semibold text-paper">Tune diffusion</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Pick a model—Flux 1.1, SDXL Lightning, or Photoreal v4—and set aspect ratio, CFG
                scale, steps, and seed.
              </p>
              <div className="mt-5 flex flex-wrap gap-1.5">
                {styleChips.map((style, index) => (
                  <span
                    key={style}
                    className={`rounded-full border px-2.5 py-1 text-[11px] ${
                      index === 0
                        ? 'border-safelight/40 bg-safelight/10 text-safelight'
                        : 'border-line bg-ink/40 text-muted'
                    }`}
                  >
                    {style}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex items-center gap-2 text-[11px] text-subtle">
                <GridIcon className="size-3.5" />
                1:1 · 4:5 · 3:2 · 16:9 · 9:16
              </div>
            </article>

            <article className="rounded-lg border border-line bg-surface/75 p-6">
              <span className="font-mono text-xs text-safelight">03</span>
              <h3 className="mt-3 text-lg font-semibold text-paper">Generate &amp; export</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                Run 1–4 variations in seconds. Download full-resolution assets, reuse seeds, or
                iterate on the same prompt.
              </p>
              <div className="mt-5 grid grid-cols-2 gap-2">
                <div className="overflow-hidden rounded-sm border border-line">
                  <SafeImage
                    src={showcaseImages[4]!.src}
                    alt={showcaseImages[4]!.prompt}
                    className="aspect-square w-full object-cover"
                  />
                </div>
                <div className="overflow-hidden rounded-sm border border-line">
                  <SafeImage
                    src={showcaseImages[5]!.src}
                    alt={showcaseImages[5]!.prompt}
                    className="aspect-square w-full object-cover"
                  />
                </div>
              </div>
              <div className="mt-3 flex items-center gap-3 text-[11px] text-subtle">
                <span className="inline-flex items-center gap-1">
                  <CopyIcon className="size-3" />
                  Copy prompt
                </span>
                <span className="inline-flex items-center gap-1 font-mono">
                  <ClockIcon className="size-3" />
                  ~3.2s
                </span>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <section className="section-pad border-b border-line">
        <div className="container-marketing">
          <SectionHeading
            title="Production-grade controls, zero clutter."
            description="Every parameter that shapes your output is transparent—from model selection and CFG scale to exact credit costs."
          />

          <Reveal delay={60} className="mt-10 grid gap-4 md:grid-cols-6">
            <article className="flex flex-col gap-5 rounded-lg border border-line bg-surface/80 p-6 md:col-span-4 md:flex-row md:items-center">
              <div className="flex flex-1 flex-col gap-2">
                <Badge tone="accent" className="w-fit">
                  Prompt workspace
                </Badge>
                <h3 className="font-display text-2xl font-semibold text-paper">
                  Precision prompt engineering.
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  Write with live character counts, one-click prompt enhancement, negative prompt
                  tags, and <kbd className="rounded border border-line px-1 py-0.5 font-mono text-[11px]">Ctrl+Enter</kbd> execution.
                </p>
              </div>
              <div className="w-full shrink-0 rounded-sm border border-line bg-ink/60 p-3 md:w-56">
                <p className="text-xs leading-relaxed text-muted">
                  A ceramic vase on linen, soft window light, quiet shadows, editorial photography
                </p>
                <div className="mt-3 flex items-center justify-between font-mono text-[10px] text-subtle">
                  <span>Negative: text, watermark</span>
                  <span>92 / 1000</span>
                </div>
                <div className="mt-3 flex items-center justify-between rounded-xs border border-safelight/30 bg-safelight/10 px-2.5 py-1.5 font-mono text-[10px] text-safelight-hover">
                  <span>Generate 1 image</span>
                  <span>2 credits</span>
                </div>
              </div>
            </article>

            <FeatureCard
              title="Styles with a point of view"
              description="Each style adds a visible set of words. You can read and edit them before you generate."
              className="md:col-span-2"
            >
              <div className="flex flex-wrap gap-1.5">
                {styleChips.slice(0, 4).map((style, index) => (
                  <span
                    key={style}
                    className={`rounded-full border px-2.5 py-1 text-[11px] ${
                      index === 1
                        ? 'border-safelight/40 bg-safelight/10 text-safelight'
                        : 'border-line bg-ink/40 text-muted'
                    }`}
                  >
                    {style}
                  </span>
                ))}
              </div>
            </FeatureCard>

            <FeatureCard
              title="Every ratio, every format"
              description="Switch between square, portrait, editorial, and widescreen frames with exact pixel dimensions."
              className="md:col-span-2"
            >
              <div className="flex items-end gap-2.5">
                {['1:1', '4:5', '3:2', '16:9'].map((ratio, index) => (
                  <div key={ratio} className="flex flex-col items-center gap-1.5">
                    <div
                      className={`rounded-xs border ${
                        index === 2 ? 'border-safelight/50 bg-safelight/15' : 'border-line bg-ink/50'
                      }`}
                      style={{
                        width: index === 3 ? 44 : 28,
                        height: index === 1 ? 36 : 28,
                      }}
                    />
                    <span className="font-mono text-[10px] text-subtle">{ratio}</span>
                  </div>
                ))}
              </div>
            </FeatureCard>

            <FeatureCard
              title="Predictable credit ledger"
              description="Every model and batch size displays its exact credit cost before you run a GPU job."
              className="md:col-span-2"
            >
              <div className="rounded-sm border border-line bg-ink/60 p-3 font-mono text-xs">
                <div className="flex items-center justify-between text-muted">
                  <span>4 images × 2 credits</span>
                  <span className="text-paper">8 credits</span>
                </div>
                <div className="mt-2 flex items-center justify-between text-[11px] text-subtle">
                  <span>Available</span>
                  <span>10 credits</span>
                </div>
              </div>
            </FeatureCard>

            <FeatureCard
              title="Private by default"
              description="Your gallery is yours. Images are served through short-lived links, and nothing is published without a deliberate choice."
              className="md:col-span-3"
            >
              <div className="flex items-center gap-2 text-xs text-muted">
                <LockIcon className="size-4 text-safelight" />
                Private gallery · expiring links
              </div>
            </FeatureCard>

            <FeatureCard
              title="Built for the whole screen"
              description="The controls, the canvas, and the history share one workspace, so you can compare frames without losing the prompt."
              className="md:col-span-3"
            >
              <div className="flex items-center gap-2 text-xs text-muted">
                <SlidersIcon className="size-4 text-safelight" />
                Controls · canvas · recent frames
              </div>
            </FeatureCard>
          </Reveal>
        </div>
      </section>

      <section className="section-pad border-b border-line">
        <div className="container-marketing">
          <SectionHeading
            title="Curated model showcase"
            description="High-resolution outputs generated across Imagine Flux 1.1, SDXL Lightning, and Photoreal v4. Hover any frame to inspect its prompt."
            action={
              <Link
                to="/explore"
                className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-paper"
              >
                Open Explore
                <ArrowRightIcon className="size-4" />
              </Link>
            }
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {showcaseImages.slice(3, 7).map((image, index) => (
              <Reveal key={image.id} delay={index * 50}>
                <ImageCard image={image} index={index} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad border-b border-line">
        <div className="container-marketing">
          <SectionHeading
            title="Production prompt templates"
            description="Ready-to-use prompts across product photography, editorial portraits, and architecture. Copy one or launch it directly in the studio."
            action={
              <Link
                to="/prompts"
                className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-paper"
              >
                Browse the library
                <ArrowRightIcon className="size-4" />
              </Link>
            }
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {promptTemplates.slice(0, 3).map((prompt, index) => (
              <Reveal key={prompt.id} delay={index * 55} className="h-full">
                <PromptCard prompt={prompt} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad border-b border-line">
        <div className="container-marketing">
          <SectionHeading
            title="Start free. Upgrade when it earns it."
            description="Ten credits each month on the Free plan. Pro and Premium add more credits, more models, and more room to work."
            action={
              <Link
                to="/pricing"
                className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-paper"
              >
                Compare plans
                <ArrowRightIcon className="size-4" />
              </Link>
            }
          />
          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {plans.map((plan, index) => (
              <Reveal key={plan.id} delay={index * 55} className="h-full">
                <PlanCard plan={plan} onChoose={() => navigate('/pricing')} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-line py-12">
        <div className="container-marketing grid gap-6 sm:grid-cols-3">
          {[
            {
              icon: LockIcon,
              title: 'Private by default',
              copy: 'Your images are not published. The Explore page shows curated work only.',
            },
            {
              icon: SparkIcon,
              title: 'Calm failure',
              copy: 'If a generation fails, credits are returned and your prompt stays in place.',
            },
            {
              icon: ClockIcon,
              title: 'Honest progress',
              copy: 'Queued, developing, finishing. No invented percentages, no fake timers.',
            },
          ].map((item) => {
            const Icon = item.icon
            return (
              <div key={item.title} className="flex gap-3">
                <Icon className="mt-0.5 size-5 shrink-0 text-safelight" />
                <div className="flex flex-col gap-1">
                  <p className="text-sm font-medium text-paper">{item.title}</p>
                  <p className="text-sm leading-relaxed text-muted">{item.copy}</p>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="section-pad border-b border-line">
        <div className="container-marketing grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal className="flex flex-col gap-4">
            <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold leading-tight tracking-tight text-paper">
              Questions, answered.
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              Quick answers on credits, diffusion models, privacy, and licensing.
            </p>
            <Link
              to="/help"
              className="inline-flex w-fit items-center gap-1.5 text-sm text-safelight transition-colors hover:text-safelight-hover"
            >
              Visit the help center
              <ArrowRightIcon className="size-4" />
            </Link>
          </Reveal>
          <Reveal delay={80} className="rounded-lg border border-line bg-surface/80 px-6">
            {faqCategories[0]!.items.map((item) => (
              <AccordionItem key={item.id} question={item.question}>
                {item.answer}
              </AccordionItem>
            ))}
          </Reveal>
        </div>
      </section>

      <CtaBand
        title="The next image is one sentence away."
        description="Open the studio, write what you can see, and let the frame do the rest. Ten free credits, no card required."
        primaryTo="/generate"
        primaryLabel="Enter the studio"
        secondaryTo="/pricing"
        secondaryLabel="See plans"
      />
    </>
  )
}
