import { cn } from '@/lib/cn'

const LOGO_SRC = '/Luminous%20purple%20aperture%20spark%20icon.png'

export function BrandMark({ className }: { className?: string }) {
  return (
    <img
      src={LOGO_SRC}
      alt=""
      aria-hidden="true"
      className={cn(
        'size-8 shrink-0 rounded-lg object-contain transition-transform duration-300 ease-out group-hover/logo:scale-[1.04]',
        className,
      )}
    />
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('group/logo inline-flex items-center gap-2.5', className)}>
      <BrandMark />
      <span className="font-display text-[19px] font-bold leading-none tracking-[-0.03em] text-paper">
        Imagine<span className="font-semibold text-safelight-hover">AI</span>
      </span>
    </span>
  )
}
