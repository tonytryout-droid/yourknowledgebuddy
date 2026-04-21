import { cn } from '@/lib/utils'

interface SectionLabelProps {
  children: React.ReactNode
  className?: string
}

export function SectionLabel({ children, className }: SectionLabelProps) {
  return (
    <span
      className={cn(
        'inline-block font-body text-[0.72rem] font-semibold uppercase tracking-eyebrow text-amber',
        className
      )}
    >
      {children}
    </span>
  )
}
