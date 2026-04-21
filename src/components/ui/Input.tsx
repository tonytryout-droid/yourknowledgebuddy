import * as React from 'react'

import { cn } from '@/lib/utils'

function Input({ className, type = 'text', ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'flex h-11 w-full min-w-0 rounded-md border border-white/[0.15] bg-white/[0.07] px-4 py-2 font-body text-sm text-cream',
        'placeholder:text-muted transition-colors duration-150',
        'focus-visible:border-amber focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-amber',
        'disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    />
  )
}

export { Input }
