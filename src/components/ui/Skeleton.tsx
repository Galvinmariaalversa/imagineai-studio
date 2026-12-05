import { cn } from '@/lib/cn'

export interface SkeletonProps {
  className?: string
}

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn('relative overflow-hidden rounded-md bg-raised/60', className)}
    >
      <div className="animate-shimmer absolute inset-0" />
    </div>
  )
}
