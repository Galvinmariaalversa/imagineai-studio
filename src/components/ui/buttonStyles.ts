import { cn } from '@/lib/cn'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger' | 'link'
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon'

export const buttonBase =
  'inline-flex items-center justify-center gap-2 font-medium transition-[color,background-color,border-color,transform,box-shadow] duration-150 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight focus-visible:ring-offset-2 focus-visible:ring-offset-ink disabled:pointer-events-none disabled:opacity-45 disabled:active:scale-100'

export const buttonVariants: Record<ButtonVariant, string> = {
  primary:
    'bg-safelight text-safelight-ink shadow-[inset_0_1px_0_rgb(255_255_255/0.16)] hover:bg-safelight-hover active:bg-safelight',
  secondary:
    'border border-line bg-surface text-paper shadow-[var(--shadow-soft)] hover:border-line-strong hover:bg-raised',
  ghost: 'text-muted hover:bg-raised hover:text-paper',
  danger: 'border border-danger/30 bg-danger/10 text-danger hover:bg-danger/20',
  link: 'text-safelight underline-offset-4 hover:underline',
}

export const buttonSizes: Record<ButtonSize, string> = {
  sm: 'h-8 rounded-sm px-3 text-xs',
  md: 'h-10 rounded-sm px-4 text-sm',
  lg: 'h-11 rounded-sm px-5 text-sm',
  icon: 'size-9 rounded-sm p-0',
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
  return cn(buttonBase, buttonVariants[variant], buttonSizes[size], className)
}
