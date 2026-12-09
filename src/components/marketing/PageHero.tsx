import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

export interface PageHeroProps {
  title: string
  description?: string
  children?: ReactNode
  className?: string
  size?: 'sm' | 'md' | 'lg'
}

const sizes = {
  sm: 'text-[clamp(1.85rem,4.5vw,3.25rem)]',
  md: 'text-[clamp(2.1rem,5.2vw,4rem)]',
  lg: 'text-[clamp(2.35rem,6vw,4.75rem)]',
}

export function PageHero({ title, description, children, className, size = 'md' }: PageHeroProps) {
  return (
    <section className={cn('border-b border-line', className)}>
      <div className="container-marketing py-11 sm:py-16 lg:py-20">
        <div className="flex max-w-4xl flex-col gap-5">
          <h1
            className={cn(
              'font-display font-bold leading-[0.98] tracking-tight text-paper',
              sizes[size],
            )}
          >
            {title}
          </h1>
          {description ? (
            <p className="max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              {description}
            </p>
          ) : null}
          {children ? <div className="pt-2">{children}</div> : null}
        </div>
      </div>
    </section>
  )
}
