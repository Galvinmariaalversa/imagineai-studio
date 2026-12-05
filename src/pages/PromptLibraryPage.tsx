import { useMemo, useState, type CSSProperties } from 'react'
import { Link } from 'react-router-dom'

import { PageHero } from '@/components/marketing/PageHero'
import { PromptCard } from '@/components/marketing/PromptCard'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { CopyIcon, SearchIcon, SparkIcon } from '@/components/ui/Icons'
import { promptCategories, promptTemplates } from '@/data/prompts'
import { cn } from '@/lib/cn'

function revealStyle(index: number): CSSProperties {
  return { '--reveal-delay': `${Math.min(index, 10) * 35}ms` } as CSSProperties
}

const notes = [
  {
    title: 'Name the subject',
    copy: 'One clear subject beats five vague ones. “A ceramic vase” gives the model a place to start.',
  },
  {
    title: 'Describe the light',
    copy: 'Soft window light, hard noon sun, amber dusk. Light is the fastest way to change the mood.',
  },
  {
    title: 'Choose a frame',
    copy: 'Wide, square, or portrait. The ratio is part of the composition, not an afterthought.',
  },
]

export function PromptLibraryPage() {
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase()
    return promptTemplates.filter((prompt) => {
      const matchesCategory = category === 'All' || prompt.category === category
      const matchesQuery =
        !needle ||
        prompt.title.toLowerCase().includes(needle) ||
        prompt.prompt.toLowerCase().includes(needle) ||
        prompt.category.toLowerCase().includes(needle)
      return matchesCategory && matchesQuery
    })
  }, [category, query])

  const hasFilters = query.trim().length > 0 || category !== 'All'

  return (
    <>
      <PageHero
        title="Prompt library"
        description="Production-tested prompt templates across product photography, editorial portraits, architecture, and concept art. Copy any template or launch it directly in the studio."
      >
        <div className="flex flex-wrap gap-2">
          <Badge tone="accent" className="font-mono">{promptTemplates.length} templates</Badge>
          <Badge tone="neutral">Commercial-ready</Badge>
          <Badge tone="outline">1-click studio launch</Badge>
        </div>
      </PageHero>

      <section className="border-b border-line">
        <div className="container-marketing flex flex-col gap-4 py-6">
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0">
              {promptCategories.map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={category === option}
                  onClick={() => setCategory(option)}
                  className={cn(
                    'shrink-0 rounded-full border px-3 py-1.5 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight',
                    category === option
                      ? 'border-safelight/40 bg-safelight/15 text-safelight-hover'
                      : 'border-line bg-transparent text-muted hover:border-line-strong hover:text-paper',
                  )}
                >
                  {option}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-subtle" />
              <label htmlFor="prompt-search" className="sr-only">
                Search prompts
              </label>
              <input
                id="prompt-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search templates"
                className="h-10 w-full rounded-sm border border-line bg-surface pl-10 pr-3 text-sm text-paper placeholder:text-subtle transition-colors hover:border-line-strong focus:border-safelight focus:outline-none focus:ring-2 focus:ring-safelight/20"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="container-marketing py-10 sm:py-12">
        {results.length === 0 ? (
          <EmptyState
            icon={<SearchIcon className="size-7" />}
            title="No prompts match that search."
            description="Try a different subject, a broader phrase, or another category."
            action={
              hasFilters ? (
                <Button
                  variant="secondary"
                  onClick={() => {
                    setQuery('')
                    setCategory('All')
                  }}
                >
                  Clear filters
                </Button>
              ) : undefined
            }
          />
        ) : (
          <>
            <div className="mb-5 flex items-center justify-between gap-3">
              <p className="font-mono text-xs text-subtle">
                Showing {results.length} of {promptTemplates.length} templates
              </p>
              {hasFilters ? (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('')
                    setCategory('All')
                  }}
                  className="text-xs text-muted underline-offset-4 transition-colors hover:text-paper hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight"
                >
                  Clear filters
                </button>
              ) : null}
            </div>
            <div
              key={`${category}|${query.trim()}`}
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {results.map((prompt, index) => (
                <div key={prompt.id} style={revealStyle(index)} className="reveal-item h-full">
                  <PromptCard prompt={prompt} />
                </div>
              ))}
            </div>
          </>
        )}
      </section>

      <section className="border-t border-line bg-ink-deep">
        <div className="container-marketing py-14 sm:py-16">
          <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
            <div className="flex flex-col gap-3">
              <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-safelight-hover">
                <SparkIcon className="size-3.5" />
                Prompting guide
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold leading-tight tracking-tight text-paper">
                Structure prompts for consistent results.
              </h2>
              <p className="max-w-md text-sm leading-relaxed text-muted">
                The library is a set of examples, not a rulebook. Start with a subject, describe the
                light, and choose the frame. Then change one thing at a time.
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={async () => {
                    const starter =
                      'A quiet still life on a linen table, soft window light, warm neutral palette, editorial photography'
                    try {
                      await navigator.clipboard.writeText(starter)
                    } catch {
                      /* clipboard unavailable in this preview */
                    }
                  }}
                >
                  <CopyIcon className="size-4" />
                  Copy a starter
                </Button>
                <Link
                  to="/help"
                  className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-paper"
                >
                  Read the help center
                </Link>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {notes.map((note, index) => (
                <article
                  key={note.title}
                  className="flex flex-col gap-2 rounded-lg border border-line bg-surface/80 p-5"
                >
                  <span className="font-mono text-xs text-safelight-hover">0{index + 1}</span>
                  <h3 className="text-sm font-semibold text-paper">{note.title}</h3>
                  <p className="text-xs leading-relaxed text-muted">{note.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
