import { forwardRef, type ButtonHTMLAttributes } from 'react'

import { cn } from '@/lib/cn'

import { Spinner } from './Spinner'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'link'
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon'

const base =
  'inline-flex items-center justify-center gap-2 font-medium transition-[color,background-color,border-color,transform,box-shadow] duration-150 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight focus-visible:ring-offset-2 focus-visible:ring-offset-ink disabled:pointer-events-none disabled:opacity-45 disabled:active:scale-100'

const variants: Record<ButtonVariant, string> = {
  primary:
    'bg-safelight text-safelight-ink shadow-[inset_0_1px_0_rgb(255_255_255/0.16)] hover:bg-safelight-hover active:bg-safelight',
  secondary:
    'border border-line bg-surface text-paper shadow-[var(--shadow-soft)] hover:border-line-strong hover:bg-raised',
  ghost: 'text-muted hover:bg-raised hover:text-paper',
  danger: 'border border-danger/30 bg-danger/10 text-danger hover:bg-danger/20',
  link: 'text-safelight underline-offset-4 hover:underline',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-8 rounded-sm px-3 text-xs',
  md: 'h-10 rounded-sm px-4 text-sm',
  lg: 'h-11 rounded-sm px-5 text-sm',
  icon: 'size-9 rounded-sm p-0',
}

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  isLoading?: boolean
}

export function buttonClassName({
  variant = 'primary',
  size = 'md',
  className,
}: {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
} = {}): string {
  return cn(base, variants[variant], sizes[size], className)
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', isLoading = false, className, children, disabled, ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={rest.type ?? 'button'}
      className={cn(base, variants[variant], sizes[size], className)}
      disabled={disabled === true || isLoading}
      aria-busy={isLoading || undefined}
      {...rest}
    >
      {isLoading ? <Spinner size="sm" label="Working" /> : null}
      {children}
    </button>
  )
})
