'use client'

import { motion } from 'framer-motion'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { EXTERNAL_URLS } from '@/lib/constants'

// ─── Framer Motion variants ───────────────────────────────────────────────────

const containerVariants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const itemVariants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

// ─── UK testimonial (Priya) ───────────────────────────────────────────────────

const UK_TESTIMONIAL = {
  quote:
    "I had been applying for 8 months and getting nowhere. One session with Sarika completely changed my approach — she spotted that my CV was not formatted for UK ATS systems at all. Six weeks later I had a Tier 2 offer from a London NHS trust. I genuinely did not think it was possible that fast.",
  personName: 'Priya M.',
  initials:   'PM',
  origin:     'India',
  destination: 'United Kingdom',
  year:        2025,
  jobTitle:   'Pharmacist',
  visaType:   'Skilled Worker Visa',
  country:    'United Kingdom',
}

// ─── Section ──────────────────────────────────────────────────────────────────

export function UKSuccessStory() {
  const { ref, inView } = useScrollReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      id="uk-success-story"
      className="relative bg-navy2 py-24 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute top-0 left-0 w-[600px] h-[600px] rounded-full bg-green/[0.04] blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left — header + CTA */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <motion.div variants={itemVariants}>
              <div className="w-12 h-0.5 bg-amber rounded-full mb-4" aria-hidden="true" />
              <SectionLabel>UK Success Story</SectionLabel>
              <h2
                className="mt-3 font-display font-semibold text-cream leading-tight mb-5 max-w-xl"
                style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)' }}
              >
                8 Months Stuck. <em className="text-amber">6 Weeks</em> to an Offer.
              </h2>
            </motion.div>
            <motion.p
              variants={itemVariants}
              className="font-body text-base text-muted leading-relaxed max-w-prose mb-8"
            >
              One of the most common reasons UK applications stall is a CV that has not
              been adapted for the UK market and ATS filters. Priya&rsquo;s story is
              representative of what a targeted session can unlock.
            </motion.p>
            <motion.div variants={itemVariants} className="flex flex-wrap gap-3">
              <Button href={EXTERNAL_URLS.bookCall} variant="primary">
                Book a UK Session &rarr;
              </Button>
              <Button href="/services#consultation-tiers" variant="ghost">
                See Pricing
              </Button>
            </motion.div>
          </motion.div>

          {/* Right — testimonial card */}
          <motion.div
            variants={itemVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className={[
              'relative rounded-xl border p-7',
              'border-amber/20 bg-gradient-to-b from-navy3 to-navy2',
              'shadow-[0_0_0_1px_rgba(232,160,32,0.10),0_20px_60px_rgba(0,0,0,0.3)]',
            ].join(' ')}
          >
            {/* Decorative quote */}
            <span
              className="absolute top-5 right-6 font-display text-[5rem] leading-none select-none pointer-events-none text-amber/[0.07]"
              aria-hidden="true"
            >
              &ldquo;
            </span>

            {/* Stars */}
            <div className="flex items-center gap-0.5 mb-5" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="currentColor" className="text-amber" aria-hidden="true">
                  <path d="M7 1l1.545 3.13 3.455.502-2.5 2.436.59 3.442L7 8.885l-3.09 1.625.59-3.442L2 4.632l3.455-.502z" />
                </svg>
              ))}
            </div>

            {/* Outcome badges */}
            <div className="flex flex-wrap gap-1.5 mb-5">
              <Badge variant="visa">{UK_TESTIMONIAL.visaType}</Badge>
              <Badge variant="country">{UK_TESTIMONIAL.country}</Badge>
              <Badge variant="role">{UK_TESTIMONIAL.jobTitle}</Badge>
            </div>

            {/* Quote */}
            <blockquote className="mb-7">
              <p
                className="font-display italic leading-[1.7] text-cream/90"
                style={{ fontSize: 'clamp(1rem, 1.8vw, 1.1rem)' }}
              >
                &ldquo;{UK_TESTIMONIAL.quote}&rdquo;
              </p>
            </blockquote>

            {/* Divider */}
            <div className="h-px bg-white/[0.08] mb-5" aria-hidden="true" />

            {/* Person */}
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-full shrink-0 bg-gradient-to-br from-amber/45 via-amber/20 to-amber/5 border border-amber/35 flex items-center justify-center"
                aria-hidden="true"
              >
                <span className="font-display text-base font-semibold text-amber leading-none">
                  {UK_TESTIMONIAL.initials}
                </span>
              </div>
              <div className="min-w-0">
                <p className="font-body text-sm font-semibold text-cream">
                  {UK_TESTIMONIAL.personName}
                </p>
                <p className="font-body text-xs text-muted mt-0.5">
                  {UK_TESTIMONIAL.origin}&nbsp;&rarr;&nbsp;{UK_TESTIMONIAL.destination}
                  &nbsp;&middot;&nbsp;{UK_TESTIMONIAL.year}
                </p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
