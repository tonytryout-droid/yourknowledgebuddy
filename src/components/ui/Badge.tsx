import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  className?: string
}

export const badgeVariants = cva(
  'inline-flex items-center gap-1.5 rounded-full border font-body leading-none whitespace-nowrap',
  {
    variants: {
      variant: {
        visa:
          'px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-wide bg-green/10 text-green border-green/25',
        country:
          'px-2.5 py-1 text-[0.7rem] font-semibold uppercase tracking-wide bg-amber/10 text-amber border-amber/25',
        role:
          'px-2.5 py-1 text-[0.7rem] font-medium uppercase tracking-wide bg-cream/[0.08] text-cream/70 border-cream/15',
        popular: 'px-3 py-1 text-[0.72rem] font-semibold bg-amber/15 text-amber border-amber/30',
        updated:
          'px-2.5 py-1 text-[0.68rem] font-semibold uppercase tracking-wide bg-green/10 text-green border-green/25',
        live: 'px-3 py-1 text-[0.72rem] font-semibold bg-green text-navy border-transparent',
        pill: 'px-3 py-1 text-[0.72rem] font-medium bg-cream/[0.08] text-cream/80 border-cream/15',
      },
    },
    defaultVariants: {
      variant: 'pill',
    },
  }
)

export function Badge({
  variant = 'pill',
  children,
  className,
}: BadgeProps & VariantProps<typeof badgeVariants>) {
  const classes = cn(badgeVariants({ variant }), className)

  if (variant === 'live') {
    return (
      <span className={classes}>
        <span
          className="w-1.5 h-1.5 rounded-full bg-navy animate-pulse-dot"
          aria-hidden="true"
        />
        {children}
      </span>
    )
  }

  if (variant === 'popular') {
    return (
      <span className={classes}>
        <span aria-hidden="true">&#11088;</span>
        {children}
      </span>
    )
  }

  return <span className={classes}>{children}</span>
}
