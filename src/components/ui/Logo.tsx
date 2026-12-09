import { useId } from 'react'

import { cn } from '@/lib/cn'

export function BrandMark({ className }: { className?: string }) {
  const uid = useId()
  const bgId = `${uid}-bg`
  const prismId = `${uid}-prism`

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn(
        'size-8 shrink-0 drop-shadow-[0_2px_6px_rgba(108,71,255,0.28)] transition-transform duration-300 ease-out group-hover/logo:scale-[1.04]',
        className,
      )}
    >
      <defs>
        <linearGradient id={bgId} x1="4" y1="2" x2="28" y2="30" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8B6FFF" />
          <stop offset="55%" stopColor="#6C47FF" />
          <stop offset="100%" stopColor="#4338CA" />
        </linearGradient>
        <linearGradient id={prismId} x1="9" y1="9" x2="23" y2="23" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#E0E7FF" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" rx="9" fill={`url(#${bgId})`} />
      <rect
        x="0.75"
        y="0.75"
        width="30.5"
        height="30.5"
        rx="8.25"
        stroke="#FFFFFF"
        strokeOpacity="0.2"
        strokeWidth="1.5"
      />
      <circle cx="16" cy="16" r="8.2" stroke="#FFFFFF" strokeOpacity="0.28" strokeWidth="1.2" />
      <path
        d="M16 7L18.3 13.7L25 16L18.3 18.3L16 25L13.7 18.3L7 16L13.7 13.7Z"
        fill={`url(#${prismId})`}
      />
      <circle cx="16" cy="16" r="1.75" fill="#4338CA" />
      <circle cx="23" cy="9" r="1.5" fill="#22D3EE" />
    </svg>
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
