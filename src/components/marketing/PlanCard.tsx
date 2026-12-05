import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { CheckIcon } from '@/components/ui/Icons'
import { cn } from '@/lib/cn'
import { formatInrFromPaise } from '@/lib/format'
import type { Plan } from '@/data/plans'

export interface PlanCardProps {
  plan: Plan
  onChoose?: (plan: Plan) => void
  current?: boolean
  className?: string
}

export function PlanCard({ plan, onChoose, current = false, className }: PlanCardProps) {
  return (
    <article
      className={cn(
        'relative flex h-full flex-col rounded-lg border p-6 transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-float sm:p-7',
        plan.featured
          ? 'border-safelight/50 bg-surface shadow-float'
          : 'border-line bg-surface/75',
        className,
      )}
    >
      {plan.featured ? (
        <Badge tone="accent" className="absolute -top-3 left-6">
          Most chosen
        </Badge>
      ) : null}

      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-base font-medium text-paper">{plan.name}</h3>
        {current ? <Badge tone="success">Current plan</Badge> : null}
      </div>

      <p className="mt-3 flex items-baseline gap-1">
        <span className="font-display text-[2.5rem] font-bold leading-none tracking-tight text-paper">
          {plan.pricePaise === 0 ? 'Free' : formatInrFromPaise(plan.pricePaise)}
        </span>
        {plan.pricePaise === 0 ? null : (
          <span className="text-sm text-muted">/ month</span>
        )}
      </p>

      <p className="mt-2 text-sm leading-relaxed text-muted">{plan.description}</p>

      <p className="mt-5 rounded-sm border border-line bg-ink/40 px-3 py-2 text-sm text-muted">
        <span className="font-semibold tabular text-paper">{plan.credits} credits</span> each month
      </p>

      <ul className="mt-5 flex flex-col gap-2.5 text-sm text-muted">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-2.5">
            <CheckIcon className="mt-0.5 size-4 shrink-0 text-safelight" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <Button
        className="mt-7 w-full"
        variant={plan.featured ? 'primary' : 'secondary'}
        onClick={() => onChoose?.(plan)}
        disabled={current}
      >
        {current ? 'Current plan' : plan.cta}
      </Button>
    </article>
  )
}
