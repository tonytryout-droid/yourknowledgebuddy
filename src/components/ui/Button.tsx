'use client'

import * as React from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-body font-semibold tracking-[0.01em] transition-all duration-200 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-navy disabled:pointer-events-none disabled:opacity-50 active:scale-[0.98]',
  {
    variants: {
      variant: {
        primary:
          'border border-amber2/50 bg-amber text-navy shadow-[inset_0_1px_0_rgba(255,255,255,0.35)] hover:-translate-y-0.5 hover:bg-amber2 hover:shadow-[0_10px_30px_rgba(232,160,32,0.30)]',
        ghost:
          'border border-cream/25 bg-navy2/45 text-cream hover:border-amber/70 hover:bg-amber/[0.10] hover:text-cream',
      },
      size: {
        default: 'min-h-[44px] px-6 py-3 text-sm',
        sm: 'min-h-[44px] px-4 py-2 text-[0.78rem]',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'default',
    },
  }
)

interface ButtonProps extends VariantProps<typeof buttonVariants> {
  children: React.ReactNode
  href?: string
  onClick?: () => void
  className?: string
  type?: 'button' | 'submit' | 'reset'
  disabled?: boolean
  'aria-label'?: string
}

function isExternal(href: string) {
  return href.startsWith('http://') || href.startsWith('https://')
}

export function Button({
  variant = 'primary',
  size = 'default',
  children,
  href,
  onClick,
  className,
  type = 'button',
  disabled,
  'aria-label': ariaLabel,
}: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size }), className)

  if (href) {
    const external = isExternal(href)
    return (
      <a
        href={href}
        className={classes}
        {...(external
          ? { target: '_blank', rel: 'noopener noreferrer' }
          : {})}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  )
}
