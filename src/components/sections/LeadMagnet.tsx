'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { cn } from '@/lib/utils'

// ─── Types ────────────────────────────────────────────────────────────────────

type FormStatus = 'idle' | 'loading' | 'success' | 'error'

// ─── Constants ────────────────────────────────────────────────────────────────

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const CHECKLIST_BULLETS = [
  'Top 47 companies with active Skilled Worker sponsor licences',
  'Sectors with the highest sponsorship rates in 2026',
  'How to find & filter the official Tier 2 sponsor register',
  'Red flags: how to spot fake or expired licences',
  'Cold-approach email template for sponsoring employers',
]

// ─── Framer Motion variants ────────────────────────────────────────────────────

const leftVariants = {
  hidden:  { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const rightVariants = {
  hidden:  { opacity: 0, x: 24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, delay: 0.15, ease: 'easeOut' } },
}

// ─── Document preview ─────────────────────────────────────────────────────────

function DocPreview({ inView }: { inView: boolean }) {
  return (
    <motion.div
      variants={leftVariants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className="relative"
    >
      {/* Shadow / depth layers */}
      <div
        className="absolute inset-0 translate-x-2 translate-y-2 rounded-2xl bg-amber/10 blur-sm"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 translate-x-1 translate-y-1 rounded-2xl border border-amber/15 bg-navy3/50"
        aria-hidden="true"
      />

      {/* Main doc card */}
      <div
        className={cn(
          'relative rounded-2xl overflow-hidden',
          'border border-amber/30 bg-gradient-to-b from-navy3 to-navy2',
          'shadow-[0_24px_64px_rgba(0,0,0,0.4)]',
        )}
      >
        {/* Document toolbar */}
        <div className="flex items-center gap-1.5 px-4 py-3 border-b border-white/[0.08] bg-navy/40">
          <span className="w-2.5 h-2.5 rounded-full bg-red-400/60" aria-hidden="true" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber/50" aria-hidden="true" />
          <span className="w-2.5 h-2.5 rounded-full bg-green/50" aria-hidden="true" />
          <span className="ml-2 font-body text-[0.65rem] text-muted/60">
            uk-sponsor-checklist-2026.pdf
          </span>
        </div>

        <div className="p-7 sm:p-8">
          {/* Free download badge */}
          <div className="mb-5 flex items-center gap-2">
            <Badge variant="updated">Free Download</Badge>
            <Badge variant="pill">2026 Edition</Badge>
          </div>

          {/* Doc title */}
          <h3 className="mb-2 font-display text-xl font-semibold leading-snug text-cream">
            The UK Sponsored Job Checklist
          </h3>
          <p className="mb-6 font-body text-sm text-muted">
            47 companies currently sponsoring international candidates
          </p>

          {/* Bullet list */}
          <ul className="mb-8 flex list-none flex-col gap-3">
            {CHECKLIST_BULLETS.map((bullet, i) => (
              <li key={i} className="flex items-start gap-3">
                <span
                  className="text-amber font-bold text-sm shrink-0 mt-0.5 leading-snug"
                  aria-hidden="true"
                >
                  &rarr;
                </span>
                <span className="font-body text-sm leading-snug text-cream/80">
                  {bullet}
                </span>
              </li>
            ))}
          </ul>

          {/* Updated date */}
          <div className="pt-5 border-t border-white/[0.08]">
            <Badge variant="updated">Updated April 2026</Badge>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// ─── Email form ───────────────────────────────────────────────────────────────

function EmailForm({ inView }: { inView: boolean }) {
  const [email, setEmail]           = useState('')
  const [status, setStatus]         = useState<FormStatus>('idle')
  const [fieldError, setFieldError] = useState('')

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setEmail(e.target.value)
    if (fieldError) setFieldError('')
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    if (!EMAIL_RE.test(email.trim())) {
      setFieldError('Please enter a valid email address.')
      return
    }

    setStatus('loading')
    setFieldError('')

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      })

      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error((data as { error?: string }).error ?? 'Request failed')
      }

      setStatus('success')
    } catch (err) {
      setStatus('error')
      setFieldError(
        err instanceof Error ? err.message : 'Something went wrong. Please try again.'
      )
    }
  }

  const isSuccess = status === 'success'

  return (
    <motion.div
      variants={rightVariants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
    >
      {/* Decorative line + label */}
      <div className="w-12 h-0.5 bg-amber rounded-full mb-4" aria-hidden="true" />
      <SectionLabel>Free Resource</SectionLabel>

      <h2
        className="mt-3 font-display font-semibold text-cream leading-tight mb-5"
        style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)' }}
      >
        Get the List. Start Applying Smarter.
      </h2>

      <p className="font-body text-base text-muted leading-relaxed max-w-prose mb-8">
        Download the same checklist our clients use to find sponsoring employers before
        their first session. No fluff — just 47 companies and a framework that works.
      </p>

      <form onSubmit={handleSubmit} noValidate>
        {/* Input + button row */}
        <div className="flex flex-col sm:flex-row gap-3">
          <label htmlFor="lead-email" className="sr-only">
            Email address
          </label>
          <Input
            id="lead-email"
            type="email"
            value={email}
            onChange={handleChange}
            placeholder="Your email address"
            disabled={isSuccess || status === 'loading'}
            autoComplete="email"
            className={cn(
              'h-11 min-w-0 flex-1',
              fieldError
                ? 'border-red-400 focus:border-red-400 focus:ring-red-400'
                : 'border-white/[0.15] focus:border-amber focus:ring-amber'
            )}
          />

          {isSuccess ? (
            <span
              className="inline-flex items-center justify-center gap-2 shrink-0 px-5 py-3 rounded-md font-body text-sm font-semibold bg-green/10 text-green border border-green/30"
            >
              &#10003; Check your inbox!
            </span>
          ) : (
            <Button
              type="submit"
              variant="primary"
              disabled={status === 'loading'}
              className="shrink-0"
            >
              {status === 'loading' ? 'Sending\u2026' : 'Send Me the List \u2192'}
            </Button>
          )}
        </div>

        {/* Field error */}
        {fieldError && (
          <p className="font-body text-xs text-red-400 mt-2" role="alert">
            {fieldError}
          </p>
        )}

        {/* Privacy assurance */}
        <p className="font-body text-xs text-muted mt-3">
          No spam. Unsubscribe anytime.
        </p>
      </form>
    </motion.div>
  )
}

// ─── Section ──────────────────────────────────────────────────────────────────

export function LeadMagnet() {
  const { ref, inView } = useScrollReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      id="checklist"
      className="relative overflow-hidden bg-navy2 py-24"
    >
      {/* Amber gradient overlay */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-amber/[0.07] via-transparent to-transparent"
        aria-hidden="true"
      />
      {/* Amber border accent */}
      <div className="amber-line" aria-hidden="true" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <DocPreview inView={inView} />
          <EmailForm inView={inView} />
        </div>
      </div>
    </section>
  )
}
