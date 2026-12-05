import { useId, useState, type ReactNode } from 'react'

import { cn } from '@/lib/cn'

import { ChevronDownIcon } from './Icons'

export interface AccordionItemProps {
  question: string
  children: ReactNode
  defaultOpen?: boolean
  className?: string
}

export function AccordionItem({
  question,
  children,
  defaultOpen = false,
  className,
}: AccordionItemProps) {
  const [open, setOpen] = useState(defaultOpen)
  const id = useId()
  const buttonId = `${id}-button`
  const panelId = `${id}-panel`

  return (
    <div className={cn('border-b border-line last:border-b-0', className)}>
      <h3>
        <button
          id={buttonId}
          type="button"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((current) => !current)}
          className="flex w-full items-center justify-between gap-4 py-4 text-left text-[15px] font-medium text-paper transition-colors hover:text-safelight focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight"
        >
          <span>{question}</span>
          <ChevronDownIcon
            className={cn(
              'size-4 shrink-0 text-subtle transition-transform duration-200',
              open ? 'rotate-180' : undefined,
            )}
          />
        </button>
      </h3>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={cn(
          'grid transition-[grid-template-rows] duration-200 ease-out',
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
        )}
      >
        <div className="overflow-hidden">
          <div className="pb-4 pr-8 text-sm leading-relaxed text-muted">{children}</div>
        </div>
      </div>
    </div>
  )
}
