import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

import { cn } from '@/lib/cn'

export interface RevealProps {
  children: ReactNode
  delay?: number
  className?: string
  variant?: 'fade-up' | 'fade'
}

/**
 * Lightweight viewport-triggered reveal using IntersectionObserver.
 * Respects prefers-reduced-motion and only animates once on entry.
 */
export function Reveal({ children, delay = 0, className, variant = 'fade-up' }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return true
    if (!('IntersectionObserver' in window)) return true
    return false
  })

  useEffect(() => {
    if (visible) return
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -36px 0px' },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [visible])

  const style: CSSProperties | undefined =
    delay > 0 ? ({ '--reveal-delay': `${delay}ms` } as CSSProperties) : undefined

  return (
    <div
      ref={ref}
      style={style}
      className={cn(
        'transition-[opacity,transform] duration-350 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[opacity,transform]',
        delay > 0 && 'delay-[var(--reveal-delay)]',
        visible
          ? 'translate-y-0 opacity-100'
          : variant === 'fade-up'
            ? 'translate-y-3 opacity-0'
            : 'opacity-0',
        className,
      )}
    >
      {children}
    </div>
  )
}
