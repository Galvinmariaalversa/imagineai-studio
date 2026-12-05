import { Link } from 'react-router-dom'

import { ImageCard } from '@/components/marketing/ImageCard'
import type { ShowcaseImage } from '@/data/showcase'

export function MasonryGrid({ images }: { images: ShowcaseImage[] }) {
  return (
    <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 xl:columns-4">
      {images.map((image, index) => (
        <div key={image.id} className="mb-4 break-inside-avoid">
          <ImageCard image={image} index={index} />
        </div>
      ))}
    </div>
  )
}

export function Filmstrip({ images }: { images: ShowcaseImage[] }) {
  return (
    <div className="no-scrollbar scroll-fade-x -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth px-4 pb-2 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
      {images.map((image, index) => (
        <Link
          key={image.id}
          to={`/image/${image.id}`}
          className="group relative w-40 shrink-0 snap-start overflow-hidden rounded-md border border-line bg-ink-deep transition-colors hover:border-line-strong focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight sm:w-48"
          aria-label={`Open ${image.title}`}
        >
          <div className="aspect-[4/5] w-full">
            <img
              src={image.src}
              alt={image.prompt}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-deep/85 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 opacity-0 transition-opacity group-hover:opacity-100">
            <span className="line-clamp-1 text-xs text-paper">{image.title}</span>
            <span className="text-[10px] tabular text-paper/60">
              {String(index + 1).padStart(2, '0')}
            </span>
          </div>
        </Link>
      ))}
    </div>
  )
}
