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

// ─── Trust indicators ─────────────────────────────────────────────────────────

const TRUST_SIGNALS = [
  { number: '600+', label: 'Clients Coached' },
  { number: '92%',  label: 'Success Rate' },
  { number: '5',    label: 'Visa Destinations' },
  { number: '3',    label: 'Service Tiers from £15' },
]

// ─── Component ────────────────────────────────────────────────────────────────

export function ServicesHero() {
  return (
    <section
      id="services-hero"
      className="relative bg-navy pt-32 pb-20 overflow-hidden"
    >
      {/* Background layers */}
      <div className="hero-dot-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full bg-amber/[0.07] blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-0 w-[500px] h-[400px] rounded-full bg-green/[0.04] blur-[100px]"
        aria-hidden="true"
      />
      {/* Top amber line */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-amber/15 to-transparent"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col items-center"
          >
            {/* Eyebrow badges */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-2 mb-8">
              <Badge variant="live">Accepting Clients</Badge>
              <Badge variant="pill">1-on-1 Consulting</Badge>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="font-display font-semibold text-cream leading-[1.1] mb-6"
              style={{ fontSize: 'clamp(2.6rem, 5.5vw, 5rem)' }}
            >
              Expert Consulting That<br />
              Changes <em className="text-amber">Where You Work</em>
            </motion.h1>

            {/* Sub */}
            <motion.p
              variants={itemVariants}
              className="font-body text-base text-muted leading-relaxed max-w-2xl mb-10"
            >
              Three streams of expertise. One team. Outcomes measured in visas approved,
              offers landed, and careers transformed — not consultation hours completed.
            </motion.p>

            {/* CTAs */}
            <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-3 mb-16">
              <Button href={EXTERNAL_URLS.bookCall} variant="primary" className="px-8">
                Book a Session &rarr;
              </Button>
              <Button href="#consultation-tiers" variant="ghost">
                View Pricing
              </Button>
            </motion.div>

            {/* Trust bar */}
            <motion.div
              variants={itemVariants}
              className="w-full max-w-3xl grid grid-cols-2 sm:grid-cols-4 divide-x divide-white/[0.08] rounded-xl overflow-hidden border border-white/[0.1] bg-navy2/60 backdrop-blur-md"
            >
              {TRUST_SIGNALS.map(({ number, label }) => (
                <div key={label} className="flex flex-col items-center justify-center px-4 py-5">
                  <span className="font-display text-2xl font-semibold text-amber leading-none mb-1">
                    {number}
                  </span>
                  <span className="font-body text-[0.65rem] font-semibold uppercase tracking-eyebrow text-muted text-center leading-tight">
                    {label}
                  </span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
