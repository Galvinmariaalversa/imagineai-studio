import { Link } from 'react-router-dom'

import { buttonClassName } from '@/components/ui/buttonStyles'
import { ApertureIcon } from '@/components/ui/Icons'

export function NotFoundPage() {
  return (
    <section className="safelight-glow">
      <div className="container-marketing flex min-h-[70vh] flex-col items-center justify-center gap-6 py-20 text-center">
        <span className="grid size-14 place-items-center rounded-xl border border-line-strong bg-surface text-safelight">
          <ApertureIcon className="size-6" />
        </span>
        <p className="font-mono text-xs text-subtle">404</p>
        <h1 className="max-w-2xl font-display text-[clamp(2.4rem,5.5vw,4.2rem)] font-bold leading-[0.98] tracking-tight text-paper">
          Page not found.
        </h1>
        <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base">
          The route you requested does not exist. Return to the studio or browse the showcase.
        </p>
        <div className="flex flex-col gap-2 pt-1 sm:flex-row">
          <Link to="/" className={buttonClassName({ size: 'md' })}>
            Back to the studio
          </Link>
          <Link to="/explore" className={buttonClassName({ size: 'md', variant: 'secondary' })}>
            Explore the gallery
          </Link>
        </div>
      </div>
    </section>
  )
}
