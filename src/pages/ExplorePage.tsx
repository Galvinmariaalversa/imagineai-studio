import { useEffect, useMemo, useState, type CSSProperties } from 'react'

import { ImageCard } from '@/components/marketing/ImageCard'
import { PageHero } from '@/components/marketing/PageHero'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { EmptyState } from '@/components/ui/EmptyState'
import { FilterIcon, SearchIcon, SlidersIcon } from '@/components/ui/Icons'
import { Skeleton } from '@/components/ui/Skeleton'
import { showcaseImages } from '@/data/showcase'
import { cn } from '@/lib/cn'

const styleOptions = ['All', ...Array.from(new Set(showcaseImages.map((image) => image.style)))]
const ratioOptions = ['All', ...Array.from(new Set(showcaseImages.map((image) => image.ratio)))]

function revealStyle(index: number): CSSProperties {
  return { '--reveal-delay': `${Math.min(index, 10) * 35}ms` } as CSSProperties
}

export function ExplorePage() {
  const [query, setQuery] = useState('')
  const [style, setStyle] = useState('All')
  const [ratio, setRatio] = useState('All')
  const [sort, setSort] = useState<'newest' | 'oldest'>('newest')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 300)
    return () => window.clearTimeout(timer)
  }, [])

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase()
    const filtered = showcaseImages.filter((image) => {
      const matchesStyle = style === 'All' || image.style === style
      const matchesRatio = ratio === 'All' || image.ratio === ratio
      const matchesQuery =
        !needle ||
        image.title.toLowerCase().includes(needle) ||
        image.prompt.toLowerCase().includes(needle) ||
        image.style.toLowerCase().includes(needle)
      return matchesStyle && matchesRatio && matchesQuery
    })

    return [...filtered].sort((a, b) => {
      const delta = new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      return sort === 'newest' ? delta : -delta
    })
  }, [query, style, ratio, sort])

  const hasFilters = query.trim().length > 0 || style !== 'All' || ratio !== 'All'

  function clearFilters() {
    setQuery('')
    setStyle('All')
    setRatio('All')
  }

  return (
    <>
      <PageHero
        title="Explore generated work"
        description="Browse curated outputs from Imagine Flux 1.1, SDXL Lightning, and Photoreal v4. Inspect the exact prompt, aspect ratio, and model—or remix any frame directly in the studio."
      >
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-subtle">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-1.5 rounded-full bg-safelight" aria-hidden="true" />
            {showcaseImages.length} showcase outputs
          </span>
          <span aria-hidden="true">·</span>
          <span>Full prompt metadata</span>
          <span aria-hidden="true">·</span>
          <span>1-click studio remix</span>
        </div>
      </PageHero>

      <section aria-label="Gallery filters" className="sticky top-16 z-30 border-b border-line bg-ink/95 backdrop-blur-sm">
        <div className="container-marketing flex flex-col gap-2.5 py-3.5">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <SearchIcon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-subtle" />
              <label htmlFor="explore-search" className="sr-only">
                Search the gallery
              </label>
              <input
                id="explore-search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search prompts, titles, or styles"
                className="h-10 w-full rounded-sm border border-line bg-surface pl-10 pr-3 text-sm text-paper placeholder:text-subtle transition-colors hover:border-line-strong focus:border-safelight focus:outline-none focus:ring-2 focus:ring-safelight/20"
              />
            </div>

            <div className="flex items-center gap-2">
              <div className="relative">
                <SlidersIcon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-subtle" />
                <label htmlFor="explore-ratio" className="sr-only">
                  Filter by aspect ratio
                </label>
                <select
                  id="explore-ratio"
                  value={ratio}
                  onChange={(event) => setRatio(event.target.value)}
                  className="h-10 appearance-none rounded-sm border border-line bg-surface pl-9 pr-8 text-sm text-paper transition-colors hover:border-line-strong focus:border-safelight focus:outline-none focus:ring-2 focus:ring-safelight/20"
                >
                  {ratioOptions.map((option) => (
                    <option key={option} value={option}>
                      {option === 'All' ? 'All ratios' : option}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex rounded-sm border border-line bg-surface p-1">
                {(['newest', 'oldest'] as const).map((option) => (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={sort === option}
                    onClick={() => setSort(option)}
                    className={cn(
                      'rounded-xs px-2.5 py-1.5 text-xs capitalize transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight',
                      sort === option ? 'bg-raised text-paper' : 'text-muted hover:text-paper',
                    )}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5 sm:flex-wrap sm:overflow-visible sm:pb-0">
            <FilterIcon className="mr-1 size-3.5 shrink-0 text-subtle" />
            {styleOptions.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={style === option}
                onClick={() => setStyle(option)}
                className={cn(
                  'shrink-0 rounded-full border px-3 py-1 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight',
                  style === option
                    ? 'border-safelight/40 bg-safelight/15 text-safelight-hover'
                    : 'border-line bg-transparent text-muted hover:border-line-strong hover:text-paper',
                )}
              >
                {option}
              </button>
            ))}
            <span className="ml-auto shrink-0 pl-2 font-mono text-xs text-subtle">
              {loading ? 'Loading…' : `${results.length} ${results.length === 1 ? 'output' : 'outputs'}`}
            </span>
          </div>
        </div>
      </section>

      <section className="container-marketing py-10 sm:py-12">
        {loading ? (
          <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4" aria-busy="true" aria-label="Loading gallery">
            {[0, 1, 2, 3, 4, 5, 6, 7].map((item) => (
              <div
                key={item}
                style={revealStyle(item)}
                className="reveal-item mb-4 break-inside-avoid"
              >
                <Skeleton className={item % 3 === 0 ? 'aspect-[4/5]' : item % 3 === 1 ? 'aspect-square' : 'aspect-[3/2]'} />
              </div>
            ))}
          </div>
        ) : results.length === 0 ? (
          <EmptyState
            icon={<SearchIcon className="size-7" />}
            title="No frames match that search."
            description="Try a broader phrase, a different style, or clear the filters to see the full gallery."
            action={
              hasFilters ? (
                <Button variant="secondary" onClick={clearFilters}>
                  Clear filters
                </Button>
              ) : undefined
            }
          />
        ) : (
          <>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                {style !== 'All' ? <Badge tone="accent">{style}</Badge> : null}
                {ratio !== 'All' ? <Badge tone="neutral">{ratio}</Badge> : null}
                {query.trim() ? <Badge tone="neutral">“{query.trim()}”</Badge> : null}
              </div>
              {hasFilters ? (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-xs text-muted underline-offset-4 transition-colors hover:text-paper hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight"
                >
                  Clear filters
                </button>
              ) : null}
            </div>

            <div
              key={`${query.trim()}|${style}|${ratio}|${sort}`}
              className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4"
            >
              {results.map((image, index) => (
                <div
                  key={image.id}
                  style={revealStyle(index)}
                  className="reveal-item mb-4 break-inside-avoid"
                >
                  <ImageCard image={image} index={index} priority={index < 4} />
                </div>
              ))}
            </div>
          </>
        )}
      </section>
    </>
  )
}
