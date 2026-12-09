import { Link } from 'react-router-dom'

import { buttonClassName } from '@/components/ui/buttonStyles'
import { ArrowRightIcon } from '@/components/ui/Icons'

export interface CtaBandProps {
  title: string
  description: string
  primaryTo: string
  primaryLabel: string
  secondaryTo?: string
  secondaryLabel?: string
}

export function CtaBand({
  title,
  description,
  primaryTo,
  primaryLabel,
  secondaryTo,
  secondaryLabel,
}: CtaBandProps) {
  return (
    <section className="safelight-glow border-y border-line bg-ink-deep">
      <div className="container-marketing flex flex-col items-center gap-6 py-20 text-center sm:py-24">
        <h2 className="max-w-3xl font-display text-[clamp(2.2rem,5vw,4rem)] font-bold leading-[1.0] tracking-tight text-paper">
          {title}
        </h2>
        <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base">{description}</p>
        <div className="flex flex-col gap-3 pt-2 sm:flex-row">
          <Link to={primaryTo} className={buttonClassName({ size: 'lg' })}>
            {primaryLabel}
            <ArrowRightIcon className="size-4" />
          </Link>
          {secondaryTo && secondaryLabel ? (
            <Link
              to={secondaryTo}
              className={buttonClassName({ size: 'lg', variant: 'secondary' })}
            >
              {secondaryLabel}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  )
}
