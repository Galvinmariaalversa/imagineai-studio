import { forwardRef, useId, type TextareaHTMLAttributes } from 'react'

import { cn } from '@/lib/cn'

export interface TextareaProps extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, 'id'> {
  id?: string
  label: string
  hint?: string
  error?: string
  showCount?: boolean
  containerClassName?: string
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  {
    id,
    label,
    hint,
    error,
    showCount = false,
    maxLength,
    value,
    className,
    containerClassName,
    required,
    ...rest
  },
  ref,
) {
  const generatedId = useId()
  const textareaId = id ?? generatedId
  const hintId = hint ? `${textareaId}-hint` : undefined
  const errorId = error ? `${textareaId}-error` : undefined
  const describedBy = [hintId, errorId].filter(Boolean).join(' ')
  const count = typeof value === 'string' ? value.length : 0

  return (
    <div className={cn('flex w-full flex-col gap-1.5', containerClassName)}>
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor={textareaId} className="text-sm font-medium text-paper">
          {label}
          {required ? (
            <span aria-hidden="true" className="ml-1 text-safelight">
              *
            </span>
          ) : null}
        </label>
        {showCount ? (
          <span className="tabular text-xs text-subtle">
            {count}
            {maxLength ? ` / ${maxLength}` : ''}
          </span>
        ) : null}
      </div>
      <textarea
        ref={ref}
        id={textareaId}
        value={value}
        maxLength={maxLength}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy || undefined}
        className={cn(
          'min-h-28 w-full resize-y rounded-sm border border-line bg-surface px-3.5 py-3 text-sm leading-relaxed text-paper placeholder:text-subtle transition-colors focus:border-safelight focus:outline-none focus:ring-2 focus:ring-safelight/25 disabled:cursor-not-allowed disabled:opacity-50',
          error ? 'border-danger focus:border-danger focus:ring-danger/25' : undefined,
          className,
        )}
        {...rest}
      />
      {hint ? (
        <p id={hintId} className="text-xs text-muted">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={errorId} className="text-xs font-medium text-danger">
          {error}
        </p>
      ) : null}
    </div>
  )
})
