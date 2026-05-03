'use client'

import { motion } from 'framer-motion'
import { useScrollReveal } from '@/hooks/useScrollReveal'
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

// ─── Section ──────────────────────────────────────────────────────────────────

export function UKPreFooterCTA() {
  const { ref, inView } = useScrollReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      id="uk-cta"
      className="relative bg-navy2 py-24 overflow-hidden"
    >
      {/* Background */}
      <div className="hero-dot-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber/15 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] rounded-full bg-amber/[0.06] blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex flex-col items-center"
        >
          <motion.span
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber/30 bg-amber/10 font-body text-xs font-semibold text-amber mb-8"
          >
            <span aria-hidden="true">🇬🇧</span>
            United Kingdom Route
          </motion.span>

          <motion.h2
            variants={itemVariants}
            className="font-display font-semibold text-cream leading-[1.1] mb-6"
            style={{ fontSize: 'clamp(2.2rem, 5.5vw, 4.2rem)' }}
          >
            Ready to Make the<br />
            UK Your <em className="text-amber">Next Step</em>?
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="font-body text-base text-muted leading-relaxed max-w-xl mb-10"
          >
            Book a UK-specific consultation and leave with a personalised visa
            route assessment, a shortlist of actively sponsoring employers for
            your occupation, and a CV adapted for the UK market.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-3">
            <Button href={EXTERNAL_URLS.bookCall} variant="primary" className="px-10">
              Book a UK Consultation &rarr;
            </Button>
            <Button href="/services#consultation-tiers" variant="ghost">
              View Pricing
            </Button>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="mt-8 font-body text-xs text-muted/60"
          >
            General guidance only &mdash; not legal or immigration advice. Always consult
            an OISC-regulated adviser for your specific situation.
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
