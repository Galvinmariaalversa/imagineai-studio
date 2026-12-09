import { useId } from 'react'

import { cn } from '@/lib/cn'

export function BrandMark({ className }: { className?: string }) {
  const bgId = useId()

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      aria-hidden="true"
      className={cn(
        'size-8 shrink-0 transition-transform duration-300 ease-out group-hover/logo:scale-[1.04]',
        className,
      )}
    >
      <defs>
        <linearGradient id={bgId} x1="4" y1="3" x2="44" y2="45" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A594FF" />
          <stop offset="45%" stopColor="#7C5CFF" />
          <stop offset="100%" stopColor="#312E81" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="44" height="44" rx="11" fill={`url(#${bgId})`} />
      <rect
        x="2.75"
        y="2.75"
        width="42.5"
        height="42.5"
        rx="10.25"
        stroke="#FFFFFF"
        strokeOpacity="0.18"
        strokeWidth="1.2"
      />
      <g fill="#FFFFFF">
        <path d="M24 8.5Q26.2 14.6 25.0 20.6L21.3 22.9Q21.8 15.6 24 8.5Z" />
        <path d="M24 8.5Q26.2 14.6 25.0 20.6L21.3 22.9Q21.8 15.6 24 8.5Z" transform="rotate(90 24 24)" />
        <path d="M24 8.5Q26.2 14.6 25.0 20.6L21.3 22.9Q21.8 15.6 24 8.5Z" transform="rotate(180 24 24)" />
        <path d="M24 8.5Q26.2 14.6 25.0 20.6L21.3 22.9Q21.8 15.6 24 8.5Z" transform="rotate(270 24 24)" />
      </g>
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
