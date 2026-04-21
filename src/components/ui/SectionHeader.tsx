import { SectionLabel } from '@/components/ui/SectionLabel'
import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  label: string
  title: string
  description?: string
  className?: string
  action?: React.ReactNode
}

export function SectionHeader({
  label,
  title,
  description,
  className,
  action,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        action
          ? 'flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between'
          : 'block',
        className
      )}
    >
      <div className="max-w-2xl">
        <SectionLabel>{label}</SectionLabel>
        <h2
          className="mt-3 font-display font-semibold leading-tight text-cream"
          style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)' }}
        >
          {title}
        </h2>
        {description ? (
          <p className="mt-4 max-w-prose font-body text-base leading-relaxed text-muted">
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  )
}
