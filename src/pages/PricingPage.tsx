import { useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'

import { CtaBand } from '@/components/marketing/CtaBand'
import { PageHero } from '@/components/marketing/PageHero'
import { PlanCard } from '@/components/marketing/PlanCard'
import { SectionHeading } from '@/components/marketing/SectionHeading'
import { AccordionItem } from '@/components/ui/Accordion'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { CheckIcon, InfoIcon, LockIcon, SparkIcon } from '@/components/ui/Icons'
import { Modal } from '@/components/ui/Modal'
import { Reveal } from '@/components/ui/Reveal'
import { useToast } from '@/components/ui/toastContext'
import { faqCategories } from '@/data/faq'
import { planComparison, plans, type Plan } from '@/data/plans'
import { formatInrFromPaise } from '@/lib/format'

const creditCosts = [
  { label: '512 × 512 (Fast)', standard: '1 credit (SDXL / Flux)', premium: '2 credits (Photoreal v4)' },
  { label: '1024 × 1024 (Square)', standard: '2 credits (Flux 1.1)', premium: '4 credits (Photoreal v4)' },
  { label: '1024 × 576 (16:9)', standard: '2 credits (Flux 1.1)', premium: '4 credits (Photoreal v4)' },
  { label: '896 × 1120 (4:5)', standard: '2 credits (Flux 1.1)', premium: '4 credits (Photoreal v4)' },
]

export function PricingPage() {
  const [preview, setPreview] = useState<Plan | null>(null)
  const { showToast } = useToast()

  function confirmPlan() {
    if (!preview) return
    setPreview(null)
    showToast(
      preview.id === 'free'
        ? 'You are currently on the Free plan.'
        : `${preview.name} plan selected. Billing portal will open at checkout.`,
      'success',
    )
  }

  return (
    <>
      <PageHero
        title="Transparent plans, predictable credits."
        description="Start with 10 free credits every month. Scale up to commercial licensing, all four diffusion models, and concurrent batch generation when your workflow grows."
      >
        <div className="flex flex-wrap items-center gap-3 text-xs text-subtle">
          <span className="inline-flex items-center gap-1.5">
            <CheckIcon className="size-3.5 text-safelight" />
            No card for Free
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5">
            <CheckIcon className="size-3.5 text-safelight" />
            Cancel any time
          </span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1.5">
            <LockIcon className="size-3.5 text-safelight" />
            Private images
          </span>
        </div>
      </PageHero>

      <section className="container-marketing py-12 sm:py-16">
        <div className="grid gap-4 md:grid-cols-3">
          {plans.map((plan, index) => (
            <div
              key={plan.id}
              style={{ '--reveal-delay': `${index * 70}ms` } as CSSProperties}
              className="reveal-item h-full"
            >
              <PlanCard plan={plan} current={plan.id === 'free'} onChoose={setPreview} />
            </div>
          ))}
        </div>
        <p className="mt-5 text-center text-xs text-subtle">
          Prices in INR, exclusive of applicable taxes. Monthly billing. The Free plan renews its
          credits each month.
        </p>
      </section>

      <section className="border-y border-line bg-ink-deep">
        <div className="container-marketing py-14 sm:py-16">
          <SectionHeading
            title="Compare the plans"
            description="The differences are deliberately small. You are paying for more room to work, not for a different studio."
          />
          <Reveal className="mt-8 overflow-x-auto rounded-lg border border-line">
            <table className="w-full min-w-[640px] border-collapse text-left text-sm">
              <caption className="sr-only">Plan comparison</caption>
              <thead>
                <tr className="border-b border-line bg-surface/80">
                  <th scope="col" className="px-4 py-3.5 text-xs font-medium text-subtle">
                    Feature
                  </th>
                  {plans.map((plan) => (
                    <th
                      key={plan.id}
                      scope="col"
                      className="px-4 py-3.5 text-xs font-semibold text-paper"
                    >
                      <span className="inline-flex items-center gap-2">
                        {plan.name}
                        {plan.featured ? <Badge tone="accent">Most chosen</Badge> : null}
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {planComparison.map((row) => (
                  <tr key={row.label} className="border-b border-line last:border-b-0">
                    <th scope="row" className="px-4 py-3.5 text-xs font-normal text-muted">
                      {row.label}
                    </th>
                    <td className="px-4 py-3.5 text-xs text-paper">{row.free}</td>
                    <td className="bg-safelight/[0.04] px-4 py-3.5 text-xs text-paper">{row.pro}</td>
                    <td className="px-4 py-3.5 text-xs text-paper">{row.premium}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="container-marketing py-14 sm:py-16">
          <Reveal className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div className="flex flex-col gap-3">
              <h2 className="font-display text-[clamp(2rem,3.5vw,3rem)] font-medium leading-tight text-paper">
                What a credit buys.
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-muted">
                A credit is the unit used to pay for a generation. The larger the image or the more
                capable the model, the more credits it costs. The exact cost is always shown next to
                the Generate button.
              </p>
              <div className="mt-2 flex items-start gap-2.5 rounded-md border border-line bg-surface/50 px-3.5 py-3">
                <InfoIcon className="mt-0.5 size-4 shrink-0 text-safelight" />
                <p className="text-xs leading-relaxed text-muted">
                  Failed generations are refunded automatically. You are never charged for an image
                  you did not receive.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-lg border border-line">
              <table className="w-full border-collapse text-left text-sm">
                <caption className="sr-only">Credit cost by resolution and model</caption>
                <thead>
                  <tr className="border-b border-line bg-surface/60">
                    <th scope="col" className="px-4 py-3 text-xs font-medium text-subtle">
                      Size
                    </th>
                    <th scope="col" className="px-4 py-3 text-xs font-medium text-subtle">
                      Standard
                    </th>
                    <th scope="col" className="px-4 py-3 text-xs font-medium text-subtle">
                      Premium
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {creditCosts.map((row) => (
                    <tr key={row.label} className="border-b border-line last:border-b-0">
                      <th scope="row" className="px-4 py-3 text-xs font-normal tabular text-paper">
                        {row.label}
                      </th>
                      <td className="px-4 py-3 text-xs text-muted">{row.standard}</td>
                      <td className="px-4 py-3 text-xs text-muted">{row.premium}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-line">
        <div className="container-marketing py-14 sm:py-16">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div className="flex flex-col gap-3">
              <h2 className="font-display text-[clamp(2rem,3.5vw,3rem)] font-medium leading-tight text-paper">
                Billing questions.
              </h2>
              <p className="max-w-sm text-sm leading-relaxed text-muted">
                The short answers. The help center covers the rest, including retention and
                cancellation.
              </p>
              <Link
                to="/help#credits-billing"
                className="inline-flex w-fit items-center gap-1.5 text-sm text-safelight transition-colors hover:text-safelight-hover"
              >
                Read credits & billing
              </Link>
            </div>
            <div className="rounded-lg border border-line bg-surface/50 px-6">
              {faqCategories[2]!.items.map((item) => (
                <AccordionItem key={item.id} question={item.question}>
                  {item.answer}
                </AccordionItem>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Ten credits to see if it fits."
        description="The Free plan is a real plan, not a trial. Open the studio, make a few frames, and decide from there."
        primaryTo="/generate"
        primaryLabel="Start free"
        secondaryTo="/help"
        secondaryLabel="Read the FAQ"
      />

      <Modal
        open={preview !== null}
        onClose={() => setPreview(null)}
        title={preview ? `${preview.name} plan` : 'Plan'}
        description="Review your selected plan before proceeding to billing."
        size="sm"
        footer={
          <>
            <Button variant="secondary" onClick={() => setPreview(null)}>
              Not now
            </Button>
            <Button onClick={confirmPlan}>
              <SparkIcon className="size-4" />
              {preview?.id === 'free' ? 'Keep Free plan' : `Preview ${preview?.name ?? 'plan'}`}
            </Button>
          </>
        }
      >
        {preview ? (
          <div className="flex flex-col gap-4">
            <div className="flex items-baseline justify-between gap-3">
              <p className="font-display text-3xl font-medium text-paper">
                {preview.pricePaise === 0 ? 'Free' : formatInrFromPaise(preview.pricePaise)}
              </p>
              {preview.pricePaise === 0 ? null : (
                <p className="text-sm text-muted">per month</p>
              )}
            </div>
            <p className="text-sm leading-relaxed text-muted">{preview.description}</p>
            <div className="rounded-md border border-line bg-ink/40 p-3 text-sm text-paper">
              <span className="font-semibold tabular">{preview.credits} credits</span> added each month
            </div>
            <ul className="flex flex-col gap-2 text-sm text-muted">
              {preview.features.map((feature) => (
                <li key={feature} className="flex items-start gap-2.5">
                  <CheckIcon className="mt-0.5 size-4 shrink-0 text-safelight" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <p className="text-xs leading-relaxed text-subtle">
              This is a frontend preview. Account creation, billing, and payment are not connected.
            </p>
          </div>
        ) : null}
      </Modal>
    </>
  )
}
