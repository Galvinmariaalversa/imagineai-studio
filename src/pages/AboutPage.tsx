import { Link } from 'react-router-dom'

import { CtaBand } from '@/components/marketing/CtaBand'
import { PageHero } from '@/components/marketing/PageHero'
import { SectionHeading } from '@/components/marketing/SectionHeading'
import { Badge } from '@/components/ui/Badge'
import { buttonClassName } from '@/components/ui/buttonStyles'
import { ArrowRightIcon, ApertureIcon, LockIcon, SparkIcon } from '@/components/ui/Icons'
import { SafeImage } from '@/components/ui/SafeImage'
import { Reveal } from '@/components/ui/Reveal'
import { showcaseImages } from '@/data/showcase'

const principles = [
  {
    title: 'Canvas-first workspace',
    copy: 'Controls stay structured and unobtrusive so your generated assets and prompt iterations stay front and center.',
  },
  {
    title: 'Transparent model parameters',
    copy: 'Model selection, CFG scale, inference steps, seed, and credit cost are always visible before you run a job.',
  },
  {
    title: 'Automatic credit protection',
    copy: 'Credit balances are server-authoritative. Any interrupted GPU job refunds its credits automatically.',
  },
  {
    title: 'Private by default',
    copy: 'Your workspace generations remain private unless you explicitly choose to export or share them.',
  },
]

const timeline = [
  {
    year: '2024',
    title: 'Core diffusion pipeline',
    copy: 'Launched our low-latency inference cluster focused on predictable credit pricing and clean prompt ergonomics.',
  },
  {
    year: '2025',
    title: 'Multi-model studio & seed control',
    copy: 'Added Flux 1.1, SDXL Lightning, and Photoreal v4 alongside deterministic seeds and guidance controls.',
  },
  {
    year: '2026',
    title: 'ImagineAI v2 Platform',
    copy: 'Introduced the unified text-to-image workbench, production prompt library, and commercial licensing tiers.',
  },
]

const numbers = [
  { value: '4', label: 'Diffusion models' },
  { value: '10', label: 'Free monthly credits' },
  { value: '<4s', label: 'Avg. inference time' },
  { value: '100%', label: 'Private by default' },
]

export function AboutPage() {
  return (
    <>
      <PageHero
        title="Precision AI image generation for modern teams."
        description="ImagineAI is a commercial text-to-image platform built around deterministic control, transparent credit pricing, and fast GPU inference."
        size="lg"
      >
        <div className="flex flex-wrap items-center gap-3">
          <Link to="/generate" className={buttonClassName({ size: 'md' })}>
            Enter the studio
            <ArrowRightIcon className="size-4" />
          </Link>
          <Link to="/explore" className={buttonClassName({ size: 'md', variant: 'secondary' })}>
            See the work
          </Link>
        </div>
      </PageHero>

      <section className="border-b border-line">
        <div className="container-marketing grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="flex flex-col gap-5">
            <p className="font-mono text-xs uppercase tracking-wider text-safelight">Our philosophy</p>
            <h2 className="font-display text-[clamp(2.1rem,4.2vw,3.4rem)] font-bold leading-[1.04] tracking-tight text-paper">
              Built for repeatable creative workflows, not guesswork.
            </h2>
            <div className="flex max-w-xl flex-col gap-4 text-sm leading-relaxed text-muted sm:text-base">
              <p>
                Commercial creative work requires predictability. ImagineAI exposes the controls
                that matter—model selection, guidance scale, inference steps, and deterministic
                seeds—without burying them under cluttered menus.
              </p>
              <p>
                Every workspace runs on dedicated GPU infrastructure with automatic credit
                protection, private-by-default asset storage, and transparent per-generation pricing.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Badge tone="accent">Multi-Model Diffusion</Badge>
              <Badge tone="neutral">SOC2-Ready Privacy</Badge>
              <Badge tone="outline">Commercial Licensing</Badge>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="col-span-2 overflow-hidden rounded-lg border border-line">
              <SafeImage
                src={showcaseImages[3]!.src}
                alt={showcaseImages[3]!.prompt}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-lg border border-line">
              <SafeImage
                src={showcaseImages[7]!.src}
                alt={showcaseImages[7]!.prompt}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
            <div className="overflow-hidden rounded-lg border border-line">
              <SafeImage
                src={showcaseImages[5]!.src}
                alt={showcaseImages[5]!.prompt}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="container-marketing py-12 sm:py-14">
          <Reveal>
            <dl className="grid grid-cols-2 gap-6 sm:grid-cols-4">
              {numbers.map((item) => (
                <div key={item.label} className="flex flex-col gap-1.5">
                  <dt className="order-2 text-xs leading-relaxed text-subtle">{item.label}</dt>
                  <dd className="order-1 font-display text-[clamp(2.4rem,4.5vw,3.5rem)] font-bold leading-none tracking-tight text-paper">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      <section className="section-pad border-b border-line">
        <div className="container-marketing">
          <SectionHeading
            title="Four things we refuse to trade."
            description="These are not values on a wall. They are constraints we use when a feature is tempting and the studio is already working."
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {principles.map((principle, index) => (
              <Reveal key={principle.title} delay={index * 50} className="h-full">
                <article className="flex h-full flex-col gap-3 rounded-lg border border-line bg-surface/80 p-6">
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-safelight-hover">
                    <ApertureIcon className="size-4" />
                    0{index + 1}
                  </span>
                  <h3 className="text-lg font-semibold text-paper">{principle.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{principle.copy}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-pad border-b border-line bg-ink-deep">
        <div className="container-marketing grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-start">
          <div className="flex flex-col gap-3">
            <p className="font-mono text-xs uppercase tracking-wider text-safelight-hover">Platform timeline</p>
            <h2 className="font-display text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold leading-tight tracking-tight text-paper">
              Built in public, shipped iteratively.
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              A focused engineering roadmap centered on inference speed, prompt ergonomics, and
              predictable credit economics.
            </p>
          </div>

          <ol className="flex flex-col">
            {timeline.map((item) => (
              <li
                key={item.year}
                className="grid gap-3 border-t border-line py-6 first:border-t-0 first:pt-0 last:pb-0 sm:grid-cols-[5rem_1fr]"
              >
                <span className="font-mono text-sm text-safelight-hover">{item.year}</span>
                <div className="flex flex-col gap-1.5">
                  <h3 className="text-base font-medium text-paper">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted">{item.copy}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="container-marketing grid gap-8 py-14 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <blockquote className="flex flex-col gap-5">
            <p className="font-display text-[clamp(1.75rem,3.2vw,2.75rem)] font-semibold leading-[1.15] tracking-tight text-paper">
              “The best AI creative tool stays out of your way—exposing the exact controls you need
              and letting the output speak.”
            </p>
            <footer className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-md border border-safelight/30 bg-safelight/12 text-safelight-hover">
                <SparkIcon className="size-4" />
              </span>
              <div className="flex flex-col">
                <span className="text-sm font-medium text-paper">ImagineAI Product Principles</span>
                <span className="font-mono text-xs text-subtle">v2.0 Architecture</span>
              </div>
            </footer>
          </blockquote>

          <div className="flex flex-col gap-3 rounded-lg border border-line bg-surface/80 p-6">
            <span className="grid size-10 place-items-center rounded-md border border-line bg-ink/60 text-safelight-hover">
              <LockIcon className="size-5" />
            </span>
            <h2 className="text-lg font-semibold text-paper">Your assets stay private.</h2>
            <p className="text-sm leading-relaxed text-muted">
              We do not train foundation models on your private generations, and nothing is
              published to Explore without explicit consent. Deleted assets are purged from
              workspace storage immediately.
            </p>
            <Link
              to="/help#account-privacy"
              className="mt-1 inline-flex w-fit items-center gap-1.5 text-sm text-safelight transition-colors hover:text-safelight-hover"
            >
              Read the privacy answers
              <ArrowRightIcon className="size-4" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        title="Come make something worth keeping."
        description="The studio is open. Ten free credits, no card, and no pressure to upgrade before you have made a single frame."
        primaryTo="/generate"
        primaryLabel="Open the studio"
        secondaryTo="/pricing"
        secondaryLabel="See plans"
      />
    </>
  )
}
