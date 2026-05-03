'use client'

import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { EXTERNAL_URLS } from '@/lib/constants'

// ─── Framer Motion variants ───────────────────────────────────────────────────

const containerVariants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.12, delayChildren: 0.08 } },
}

const itemVariants = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

// ─── Quick stats ──────────────────────────────────────────────────────────────

const UK_STATS = [
  { number: '50,000+', label: 'Licensed UK Sponsors' },
  { number: '£30,700', label: 'Min. Skilled Worker Salary' },
  { number: '5 Years', label: 'Route to Settlement' },
  { number: '£20.9k',  label: 'Median Tech Salary (London)' },
]

// ─── Component ────────────────────────────────────────────────────────────────

export function UKHero() {
  return (
    <section
      id="uk-hero"
      className="relative bg-navy pt-32 pb-20 overflow-hidden"
    >
      {/* Background */}
      <div className="hero-dot-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-20 -left-40 w-[700px] h-[600px] rounded-full bg-amber/[0.07] blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-green/[0.04] blur-[100px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-amber/15 to-transparent"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-start max-w-3xl"
        >
          {/* Eyebrow */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-2 mb-8">
            <span
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-amber/30 bg-amber/10 font-body text-xs font-semibold text-amber"
              aria-label="United Kingdom"
            >
              <span aria-hidden="true">🇬🇧</span>
              United Kingdom
            </span>
            <Badge variant="updated">Updated 2026</Badge>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-display font-semibold text-cream leading-[1.1] mb-6"
            style={{ fontSize: 'clamp(2.6rem, 5.5vw, 5rem)' }}
          >
            Your Complete Guide to<br />
            Working in the <em className="text-amber">UK</em>
          </motion.h1>

          {/* Sub */}
          <motion.p
            variants={itemVariants}
            className="font-body text-base text-muted leading-relaxed max-w-2xl mb-4"
          >
            The UK Skilled Worker visa route is one of the most accessible paths to
            international employment for professionals with a recognised job offer. This
            guide covers eligibility, salary thresholds, sponsor register strategy, and
            the sectors actively hiring internationally.
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="font-body text-sm text-muted/70 italic mb-10"
          >
            All figures reflect rules in force from January 2026.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-3 mb-16">
            <Button href={EXTERNAL_URLS.bookCall} variant="primary" className="px-8">
              Book a UK Consultation &rarr;
            </Button>
            <Button href="#uk-visa-routes" variant="ghost">
              Explore Visa Routes
            </Button>
          </motion.div>

          {/* Stats bar */}
          <motion.div
            variants={itemVariants}
            className="w-full grid grid-cols-2 sm:grid-cols-4 divide-x divide-white/[0.08] rounded-xl overflow-hidden border border-white/[0.1] bg-navy2/60 backdrop-blur-md"
          >
            {UK_STATS.map(({ number, label }) => (
              <div key={label} className="flex flex-col items-center justify-center px-4 py-5">
                <span className="font-display text-xl font-semibold text-amber leading-none mb-1">
                  {number}
                </span>
                <span className="font-body text-[0.62rem] font-semibold uppercase tracking-eyebrow text-muted text-center leading-tight">
                  {label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
