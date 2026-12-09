import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'

import { PageHero } from '@/components/marketing/PageHero'
import { AccordionItem } from '@/components/ui/Accordion'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { buttonClassName } from '@/components/ui/buttonStyles'
import { EmptyState } from '@/components/ui/EmptyState'
import { Reveal } from '@/components/ui/Reveal'
import {
  ArrowRightIcon,
  CheckIcon,
  ClockIcon,
  HelpIcon,
  InfoIcon,
  SearchIcon,
  SparkIcon,
} from '@/components/ui/Icons'
import { faqCategories, popularQuestions } from '@/data/faq'

const statusItems = [
  { label: 'GPU inference cluster', state: 'Operational' },
  { label: 'Asset storage & CDN', state: 'Operational' },
  { label: 'Billing & credit ledger', state: 'Operational' },
]

export function HelpPage() {
  const [query, setQuery] = useState('')

  const needle = query.trim().toLowerCase()
  const results = useMemo(() => {
    if (!needle) return faqCategories
    return faqCategories
      .map((category) => ({
        ...category,
        items: category.items.filter(
          (item) =>
            item.question.toLowerCase().includes(needle) ||
            item.answer.toLowerCase().includes(needle),
        ),
      }))
      .filter((category) => category.items.length > 0)
  }, [needle])

  const totalResults = results.reduce((sum, category) => sum + category.items.length, 0)

  return (
    <>
      <PageHero
        title="Help & documentation"
        description="Answers on diffusion models, inference parameters, credit billing, and commercial licensing. Need account support? Reach our team anytime."
      >
        <div className="flex w-full max-w-xl flex-col gap-2">
          <div className="relative">
            <SearchIcon className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-subtle" />
            <label htmlFor="help-search" className="sr-only">
              Search the help center
            </label>
            <input
              id="help-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search questions, credits, privacy…"
              className="h-11 w-full rounded-sm border border-line bg-surface pl-10 pr-4 text-sm text-paper placeholder:text-subtle transition-colors hover:border-line-strong focus:border-safelight focus:outline-none focus:ring-2 focus:ring-safelight/20"
            />
          </div>
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="pr-1 text-xs text-subtle">Popular:</span>
            {popularQuestions.map((question) => (
              <button
                key={question}
                type="button"
                onClick={() => setQuery(question.replace(/\?$/, ''))}
                className="rounded-full border border-line bg-transparent px-2.5 py-1 text-[11px] text-muted transition-colors hover:border-line-strong hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight"
              >
                {question}
              </button>
            ))}
          </div>
        </div>
      </PageHero>

      <div className="container-marketing py-10 sm:py-14">
        <div className="grid gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:items-start">
          <aside className="hidden flex-col gap-6 lg:sticky lg:top-24 lg:flex">
            <nav aria-label="Help categories" className="flex flex-col gap-1">
              <p className="px-2 pb-2 text-xs text-subtle">Categories</p>
              {faqCategories.map((category) => (
                <a
                  key={category.id}
                  href={`#${category.id}`}
                  className="rounded-sm px-2 py-2 text-sm text-muted transition-colors hover:bg-raised/60 hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight"
                >
                  {category.title}
                </a>
              ))}
            </nav>

            <div className="rounded-lg border border-line bg-surface/80 p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-medium text-paper">Still stuck?</p>
                <SparkIcon className="size-4 text-safelight" />
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                Write to the studio and a person will answer, usually within one working day.
              </p>
              <a
                href="mailto:studio@imagineai.example"
                className={buttonClassName({ size: 'sm', className: 'mt-3 w-full' })}
              >
                Email the studio
              </a>
            </div>

            <div id="status" className="scroll-mt-24 rounded-lg border border-line bg-ink-deep p-4">
              <div className="flex items-center gap-2">
                <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
                <p className="text-sm font-medium text-paper">All systems normal</p>
              </div>
              <ul className="mt-3 flex flex-col gap-2">
                {statusItems.map((item) => (
                  <li key={item.label} className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="text-subtle">{item.label}</span>
                    <span className="inline-flex items-center gap-1 text-success">
                      <CheckIcon className="size-3" />
                      {item.state}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 flex items-center gap-1.5 text-[10px] text-subtle">
                <ClockIcon className="size-3" />
                Updated a few minutes ago
              </p>
            </div>
          </aside>

          <div className="flex flex-col gap-10">
            {needle ? (
              <p className="text-xs text-subtle" aria-live="polite">
                {totalResults === 0
                  ? 'No matching answers'
                  : `${totalResults} ${totalResults === 1 ? 'answer' : 'answers'} for “${query.trim()}”`}
              </p>
            ) : null}

            {totalResults === 0 ? (
              <EmptyState
                icon={<HelpIcon className="size-7" />}
                title="We could not find an answer for that."
                description="Try a shorter phrase, or write to the studio and a person will help."
                action={
                  <div className="flex flex-wrap justify-center gap-2">
                    <Button variant="secondary" onClick={() => setQuery('')}>
                      Clear search
                    </Button>
                    <a
                      href="mailto:studio@imagineai.example"
                      className={buttonClassName({ size: 'md' })}
                    >
                      Email the studio
                    </a>
                  </div>
                }
              />
            ) : (
              results.map((category, categoryIndex) => (
                <Reveal key={category.id} delay={Math.min(categoryIndex, 3) * 50}>
                  <section
                    id={category.id}
                    aria-labelledby={`${category.id}-heading`}
                    className="scroll-mt-24"
                  >
                  <div className="flex flex-col gap-1.5 border-b border-line pb-4">
                    <div className="flex items-center gap-2">
                      <h2
                        id={`${category.id}-heading`}
                        className="font-display text-2xl font-medium text-paper sm:text-3xl"
                      >
                        {category.title}
                      </h2>
                      <Badge tone="neutral">{category.items.length}</Badge>
                    </div>
                    <p className="text-sm text-muted">{category.description}</p>
                  </div>
                  <div className="mt-1">
                    {category.items.map((item, index) => (
                      <AccordionItem
                        key={`${item.id}-${needle}`}
                        question={item.question}
                        defaultOpen={Boolean(needle) && index === 0}
                      >
                        {item.answer}
                      </AccordionItem>
                    ))}
                  </div>
                </section>
              </Reveal>
              ))
            )}

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="flex flex-col gap-3 rounded-lg border border-line bg-surface/80 p-5">
                <span className="grid size-9 place-items-center rounded-md border border-line bg-ink/60 text-safelight-hover">
                  <InfoIcon className="size-4" />
                </span>
                <h2 className="text-base font-semibold text-paper">Workspace environment</h2>
                <p className="text-sm leading-relaxed text-muted">
                  All studio controls, diffusion parameters, and gallery filters are interactive.
                  Interrupted GPU jobs automatically refund credits to your workspace balance.
                </p>
                <Link
                  to="/about"
                  className="mt-auto inline-flex items-center gap-1.5 text-sm text-safelight transition-colors hover:text-safelight-hover"
                >
                  About the studio
                  <ArrowRightIcon className="size-4" />
                </Link>
              </div>

              <div className="flex flex-col gap-3 rounded-lg border border-line bg-surface/50 p-5">
                <span className="grid size-9 place-items-center rounded-full border border-line bg-ink/50 text-safelight">
                  <SparkIcon className="size-4" />
                </span>
                <h2 className="text-base font-semibold text-paper">Start with a prompt</h2>
                <p className="text-sm leading-relaxed text-muted">
                  The prompt library has working examples with settings and notes. Copy one into the
                  studio and change a single thing to see what moves.
                </p>
                <Link
                  to="/prompts"
                  className="mt-auto inline-flex items-center gap-1.5 text-sm text-safelight transition-colors hover:text-safelight-hover"
                >
                  Open the prompt library
                  <ArrowRightIcon className="size-4" />
                </Link>
              </div>
            </div>

            <div className="flex flex-col gap-3 rounded-lg border border-safelight/25 bg-safelight/[0.06] p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-col gap-1">
                <h2 className="text-base font-semibold text-paper">Need a person?</h2>
                <p className="text-sm leading-relaxed text-muted">
                  Email the studio. Include the prompt and settings if a generation went wrong.
                </p>
              </div>
              <a
                href="mailto:studio@imagineai.example"
                className={buttonClassName({ size: 'md', className: 'shrink-0' })}
              >
                Email the studio
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
