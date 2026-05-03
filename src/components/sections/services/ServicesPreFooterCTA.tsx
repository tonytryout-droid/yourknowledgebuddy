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

export function ServicesPreFooterCTA() {
  const { ref, inView } = useScrollReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      id="services-cta"
      className="relative bg-navy py-24 overflow-hidden"
    >
      {/* Background */}
      <div className="hero-dot-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber/20 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] rounded-full bg-amber/[0.07] blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex flex-col items-center"
        >
          <motion.p
            variants={itemVariants}
            className="font-body text-[0.72rem] font-semibold uppercase tracking-eyebrow text-amber mb-5"
          >
            Ready When You Are
          </motion.p>

          <motion.h2
            variants={itemVariants}
            className="font-display font-semibold text-cream leading-[1.1] mb-6"
            style={{ fontSize: 'clamp(2.2rem, 5.5vw, 4.2rem)' }}
          >
            Your Next Chapter<br />
            Starts with One Call
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="font-body text-base text-muted leading-relaxed max-w-xl mb-10"
          >
            Most professionals wait 12 months longer than they need to. Book a session
            this week and leave with a plan you can execute immediately.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-wrap items-center justify-center gap-3">
            <Button href={EXTERNAL_URLS.bookCall} variant="primary" className="px-10">
              Book a Session &rarr;
            </Button>
            <Button href={EXTERNAL_URLS.serviceQuestion} variant="ghost">
              Ask a Quick Question
            </Button>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="mt-8 font-body text-xs text-muted/60"
          >
            General guidance only &mdash; not legal or immigration advice.
          </motion.p>
        </motion.div>
      </div>
    </section>
  )
}
