'use client'

import { motion } from 'framer-motion'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Badge } from '@/components/ui/Badge'
import { testimonials, type Testimonial } from '@/data/testimonials'
import { cn } from '@/lib/utils'

// ─── Framer Motion variants — defined at file top per design skill ────────────

const containerVariants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.09 } },
}

const cardVariants = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

const headerVariants = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

// ─── Stars ────────────────────────────────────────────────────────────────────

function Stars({ count = 5 }: { count?: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          width="14"
          height="14"
          viewBox="0 0 14 14"
          fill="currentColor"
          className="text-amber"
          aria-hidden="true"
        >
          <path d="M7 1l1.545 3.13 3.455.502-2.5 2.436.59 3.442L7 8.885l-3.09 1.625.59-3.442L2 4.632l3.455-.502z" />
        </svg>
      ))}
    </div>
  )
}

// ─── Initials avatar ──────────────────────────────────────────────────────────

function Avatar({ initials }: { initials: string }) {
  return (
    <div
      className="w-12 h-12 rounded-full shrink-0 bg-gradient-to-br from-amber/45 via-amber/20 to-amber/5 border border-amber/35 flex items-center justify-center"
      aria-hidden="true"
    >
      <span className="font-display text-base font-semibold text-amber leading-none">
        {initials}
      </span>
    </div>
  )
}

// ─── Testimonial card ─────────────────────────────────────────────────────────

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <motion.div
      variants={cardVariants}
      className={cn(
        'group relative flex flex-col h-full rounded-xl border transition-all duration-300',
        'border-white/[0.09] bg-navy/60 backdrop-blur-sm',
        'hover:-translate-y-1.5 hover:border-amber/25',
        'hover:shadow-[0_16px_48px_rgba(0,0,0,0.3)]',
        'p-7'
      )}
    >
      {/* Decorative large quote mark */}
      <span
        className="absolute top-5 right-6 font-display text-[5rem] leading-none select-none pointer-events-none text-amber/[0.07]"
        aria-hidden="true"
      >
        &ldquo;
      </span>

      {/* Stars */}
      <div className="mb-5">
        <Stars />
      </div>

      {/* Outcome badge trifecta — do not remove any of these three */}
      <div className="flex flex-wrap gap-1.5 mb-5">
        <Badge variant="visa">{testimonial.visaType}</Badge>
        <Badge variant="country">{testimonial.country}</Badge>
        <Badge variant="role">{testimonial.jobTitle}</Badge>
      </div>

      {/* Quote */}
      <blockquote className="flex-grow mb-7">
        <p
          className="font-display italic leading-[1.7] text-cream/90"
          style={{ fontSize: 'clamp(1rem, 1.8vw, 1.15rem)' }}
        >
          &ldquo;{testimonial.quote}&rdquo;
        </p>
      </blockquote>

      {/* Divider */}
      <div className="h-px bg-white/[0.08] mb-5" aria-hidden="true" />

      {/* Person row */}
      <div className="flex items-center gap-3">
        <Avatar initials={testimonial.initials} />
        <div className="min-w-0">
          <p className="font-body text-sm font-semibold leading-tight text-cream">
            {testimonial.personName}
          </p>
          <p className="mt-0.5 font-body text-xs text-muted">
            {testimonial.origin}&nbsp;&rarr;&nbsp;{testimonial.destination}
            &nbsp;&middot;&nbsp;{testimonial.year}
          </p>
        </div>
      </div>
    </motion.div>
  )
}

// ─── Section ──────────────────────────────────────────────────────────────────

export function Testimonials() {
  const { ref, inView } = useScrollReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      id="stories"
      className="relative bg-navy2 py-24 overflow-hidden"
    >
      {/* Subtle section ambient */}
      <div
        className="pointer-events-none absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-green/[0.035] blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section header */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mb-16"
        >
          <div className="w-12 h-0.5 bg-amber rounded-full mb-4" aria-hidden="true" />
          <SectionLabel>Success Stories</SectionLabel>
          <h2
            className="mt-3 font-display font-semibold text-cream leading-tight max-w-2xl"
            style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)' }}
          >
            Real People, Real Visas
          </h2>
          <p className="mt-4 max-w-prose font-body text-base leading-relaxed text-muted">
            600+ professionals have navigated this process with us. Each badge represents
            a real outcome — a real visa, a real job, a real move.
          </p>
        </motion.div>

        {/* 3-column card grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch"
        >
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </motion.div>

      </div>
    </section>
  )
}
