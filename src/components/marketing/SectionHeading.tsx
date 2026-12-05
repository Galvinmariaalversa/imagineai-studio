import type { ReactNode } from 'react'

import { cn } from '@/lib/cn'

export interface SectionHeadingProps {
  title: string
  description?: string
  action?: ReactNode
  className?: string
}

export function SectionHeading({ title, description, action, className }: SectionHeadingProps) {
  return (
    <div
      className={cn(
        'flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between',
        className,
      )}
    >
      <div className="flex max-w-2xl flex-col gap-2">
        <h2 className="font-display text-[clamp(1.85rem,3.2vw,2.75rem)] font-bold leading-[1.06] tracking-tight text-paper">
          {title}
        </h2>
        {description ? (
          <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}
