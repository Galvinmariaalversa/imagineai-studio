import { useId } from 'react'

import { cn } from '@/lib/cn'

export function BrandMark({ className }: { className?: string }) {
  const gradId = useId()

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      className={cn('size-8 shrink-0', className)}
    >
      <defs>
        <linearGradient id={gradId} x1="5" y1="5" x2="27" y2="27" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9175FF" />
          <stop offset="55%" stopColor="#7C5CFF" />
          <stop offset="100%" stopColor="#22D3EE" />
        </linearGradient>
      </defs>
      <rect x="0.75" y="0.75" width="30.5" height="30.5" rx="8" fill="#101218" stroke="#2D3244" strokeWidth="1.5" />
      <path
        d="M7.5 11V8.5C7.5 7.95 7.95 7.5 8.5 7.5H11M21 7.5H23.5C24.05 7.5 24.5 7.95 24.5 8.5V11M24.5 21V23.5C24.5 24.05 24.05 24.5 23.5 24.5H21M11 24.5H8.5C7.95 24.5 7.5 24.05 7.5 23.5V21"
        stroke="#646C84"
        strokeWidth="1.35"
        strokeLinecap="round"
      />
      <path
        d="M16 6.8L18.2 13.8L25.2 16L18.2 18.2L16 25.2L13.8 18.2L6.8 16L13.8 13.8Z"
        fill={`url(#${gradId})`}
        className="transition-transform duration-300 ease-out origin-center group-hover/logo:scale-105"
      />
      <circle cx="16" cy="16" r="1.8" fill="#08090D" />
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn('group/logo inline-flex items-center gap-2.5', className)}>
      <BrandMark />
      <span className="font-display text-[19px] font-bold leading-none tracking-tight text-paper">
        Imagine
        <span className="ml-1 rounded border border-line bg-raised px-1.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-muted">
          AI
        </span>
      </span>
    </span>
  )
}
