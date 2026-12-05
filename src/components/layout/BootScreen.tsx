import { useEffect, useState } from 'react'

import { BrandMark } from '@/components/ui/Logo'
import { cn } from '@/lib/cn'

type BootPhase = 'in' | 'out' | 'done'

const OUT_DURATION = 300
const HOLD_DURATION = 600

/**
 * A short, skippable first-load splash. It never waits on the network: the
 * studio is usable as soon as the overlay lifts, and any click or key press
 * dismisses it immediately.
 */
export function BootScreen() {
  const [phase, setPhase] = useState<BootPhase>(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'done'
    }
    return 'in'
  })
  const active = phase !== 'done'

  useEffect(() => {
    if (!active) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [active])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let exitTimer = 0
    const leave = () => {
      setPhase((current) => (current === 'in' ? 'out' : current))
      window.clearTimeout(exitTimer)
      exitTimer = window.setTimeout(() => setPhase('done'), OUT_DURATION)
    }

    const holdTimer = window.setTimeout(leave, HOLD_DURATION)
    const skip = () => {
      window.clearTimeout(holdTimer)
      leave()
    }

    window.addEventListener('pointerdown', skip)
    window.addEventListener('keydown', skip)

    return () => {
      window.clearTimeout(holdTimer)
      window.clearTimeout(exitTimer)
      window.removeEventListener('pointerdown', skip)
      window.removeEventListener('keydown', skip)
    }
  }, [])

  if (phase === 'done') return null

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Opening the studio"
      className={cn(
        'safelight-glow fixed inset-0 z-[100] grid cursor-pointer place-items-center bg-ink',
        phase === 'out' && 'boot-leaving pointer-events-none',
      )}
    >
      <div className="flex flex-col items-center gap-7 px-6 text-center">
        <div className="relative grid size-20 place-items-center">
          <span
            className="boot-ring absolute inset-0 rounded-full border border-line border-t-safelight"
            aria-hidden="true"
          />
          <span className="boot-aperture grid size-14 place-items-center rounded-xl border border-line-strong bg-surface shadow-float">
            <BrandMark className="size-9" />
          </span>
        </div>

        <div className="boot-word flex flex-col items-center gap-2">
          <p className="font-display text-2xl font-bold leading-none tracking-tight text-paper">
            Imagine
            <span className="ml-1.5 rounded border border-line bg-raised px-1.5 py-0.5 font-mono text-[11px] font-semibold tracking-wider text-muted">
              AI
            </span>
          </p>
          <p className="font-mono text-xs tracking-wide text-subtle">Loading workspace…</p>
        </div>

        <div className="h-0.5 w-48 overflow-hidden rounded-full bg-line" aria-hidden="true">
          <div className="boot-bar-fill h-full w-full rounded-full bg-safelight" />
        </div>
      </div>

      <span className="absolute bottom-8 text-[11px] text-subtle">Click anywhere to enter</span>
    </div>
  )
}
