'use client'

import { motion } from 'framer-motion'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { EXTERNAL_URLS } from '@/lib/constants'

// ─── Framer Motion variants — defined at file top per design skill ────────────

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.13, delayChildren: 0.1 },
  },
}

const itemVariants = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const statVariants = {
  hidden:  { opacity: 0, y: 16 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.75 + i * 0.1, ease: 'easeOut' },
  }),
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const DESTINATIONS = [
  { code: 'UK', country: 'United Kingdom' },
  { code: 'CA', country: 'Canada' },
  { code: 'AU', country: 'Australia' },
  { code: 'IE', country: 'Ireland' },
  { code: 'NZ', country: 'New Zealand' },
]

const STATS = [
  { number: '600+', label: 'Professionals Coached' },
  { number: '5',    label: 'Visa Destinations' },
  { number: '92%',  label: 'Success Rate' },
]

// ─── Main component ───────────────────────────────────────────────────────────

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center bg-navy pt-24 pb-20 overflow-hidden"
    >
      {/* ── Background layers ── */}
      {/* Dot-grid texture */}
      <div className="hero-dot-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      {/* Amber radial glow — top-left */}
      <div
        className="pointer-events-none absolute -top-40 -left-40 w-[900px] h-[900px] rounded-full bg-amber/[0.07] blur-[120px]"
        aria-hidden="true"
      />
      {/* Green radial glow — bottom-right */}
      <div
        className="pointer-events-none absolute -bottom-40 -right-40 w-[700px] h-[700px] rounded-full bg-green/[0.045] blur-[100px]"
        aria-hidden="true"
      />
      {/* Subtle centre vignette to lift the content */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-radial from-transparent via-transparent to-navy/60"
        aria-hidden="true"
      />

      {/* ── Main content ── */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center">

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="w-full flex flex-col items-center"
        >
          {/* Eyebrow badges */}
          <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-2 mb-8">
            <Badge variant="live">Accepting clients</Badge>
            <Badge variant="pill">Immigration &amp; Career Coaching</Badge>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={itemVariants}
            className="font-display font-semibold text-cream leading-[1.1] mb-6"
            style={{ fontSize: 'clamp(3rem, 7.5vw, 6.5rem)' }}
          >
            Get a Sponsored Job<br />
            Abroad &mdash; <em className="text-amber">Without</em><br />
            Getting Stuck
          </motion.h1>

          {/* Sub copy */}
          <motion.p
            variants={itemVariants}
            className="font-body text-base text-muted leading-relaxed max-w-2xl mb-10"
          >
            Sarika &amp; Adi help international professionals navigate UK, Canada, and
            Australian visa routes, find sponsored employers, and land offers faster
            than going it alone.
          </motion.p>

          {/* CTA row */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-3 mb-12"
          >
            <Button
              href={EXTERNAL_URLS.bookCall}
              variant="primary"
              className="text-[0.95rem] px-8"
            >
              Book Free Strategy Call &rarr;
            </Button>
            <Button href="#stories" variant="ghost">
              See Success Stories
            </Button>
          </motion.div>

          {/* Destination chips */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-2 mb-14"
          >
            {DESTINATIONS.map(({ code, country }) => (
              <span
                key={code}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/[0.12] bg-navy2/60 backdrop-blur-sm font-body text-xs font-medium text-cream/75 hover:border-amber/40 hover:text-cream transition-all duration-150 cursor-default"
              >
                <span
                  className="rounded-sm border border-white/[0.15] bg-navy/80 px-1.5 py-0.5 font-body text-[0.6rem] font-semibold tracking-eyebrow text-cream/80 uppercase"
                  aria-hidden="true"
                >
                  {code}
                </span>
                {country}
              </span>
            ))}
          </motion.div>
        </motion.div>

        {/* Stats grid — staggered in separately so hero content isn't delayed */}
        <div className="w-full max-w-2xl mx-auto grid grid-cols-3 divide-x divide-white/[0.08] rounded-xl overflow-hidden border border-white/[0.1] bg-navy2/55 backdrop-blur-md shadow-[0_16px_64px_rgba(0,0,0,0.28)]">
          {STATS.map(({ number, label }, i) => (
            <motion.div
              key={label}
              custom={i}
              variants={statVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-col items-center justify-center px-4 py-5"
            >
              <span className="font-display text-3xl font-semibold text-amber leading-none mb-1">
                {number}
              </span>
              <span className="font-body text-[0.68rem] font-semibold uppercase tracking-eyebrow text-muted text-center leading-tight">
                {label}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}
