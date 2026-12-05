import { Link } from 'react-router-dom'
import type { CSSProperties } from 'react'

import { SafeImage } from '@/components/ui/SafeImage'
import { cn } from '@/lib/cn'
import type { ShowcaseImage } from '@/data/showcase'

export interface ImageCardProps {
  image: ShowcaseImage
  index?: number
  className?: string
  priority?: boolean
  fill?: boolean
}

export function ImageCard({
  image,
  index,
  className,
  priority = false,
  fill = false,
}: ImageCardProps) {
  const ratioStyle = { '--ratio': `${image.width} / ${image.height}` } as CSSProperties

  return (
    <Link
      to={`/image/${image.id}`}
      aria-label={`Open ${image.title}`}
      className={cn(
        'group relative block overflow-hidden rounded-lg border border-line bg-surface transition-[border-color,transform,box-shadow] duration-200 hover:border-line-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight',
        fill
          ? 'sm:h-full'
          : 'hover:-translate-y-0.5 hover:shadow-float focus-visible:-translate-y-0.5 focus-visible:shadow-float',
        className,
      )}
    >
      <div
        style={ratioStyle}
        className={cn(
          'relative aspect-[var(--ratio)] w-full',
          fill ? 'sm:aspect-auto sm:h-full' : undefined,
        )}
      >
        <SafeImage
          src={image.src}
          alt={image.prompt}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.015]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-deep/90 via-ink-deep/10 to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100" />
        {index !== undefined ? (
          <span className="absolute left-3 top-3 rounded-full border border-paper/15 bg-ink-deep/60 px-2 py-0.5 text-[10px] font-medium tabular text-paper/80 backdrop-blur-sm">
            {String(index + 1).padStart(2, '0')}
          </span>
        ) : null}
        <div className="absolute inset-x-0 bottom-0 translate-y-2 p-4 opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
          <p className="line-clamp-2 text-sm leading-snug text-paper">{image.prompt}</p>
          <p className="mt-1.5 font-mono text-[11px] text-paper/65">
            {image.style} · {image.ratio} · {image.model}
          </p>
        </div>
      </div>
    </Link>
  )
}
