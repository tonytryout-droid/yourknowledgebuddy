'use client'

import { motion } from 'framer-motion'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Button } from '@/components/ui/Button'
import { EXTERNAL_URLS } from '@/lib/constants'

// ─── Framer Motion variants — defined at file top per design skill ────────────

const containerVariants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const itemVariants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

// ─── Component ────────────────────────────────────────────────────────────────

export function PreFooterCTA() {
  const { ref, inView } = useScrollReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      className="relative bg-navy3 py-28 overflow-hidden border-t border-white/[0.07]"
    >
      {/* Large amber glow — centred */}
      <div
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
        aria-hidden="true"
      >
        <div className="w-[900px] h-[500px] rounded-full bg-amber/[0.07] blur-[120px]" />
      </div>

      {/* Dot-grid texture (lighter density for this section) */}
      <div className="hero-dot-grid pointer-events-none absolute inset-0 opacity-50" aria-hidden="true" />

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex flex-col items-center"
        >
          {/* Label */}
          <motion.div variants={itemVariants} className="mb-6">
            <div className="w-12 h-0.5 bg-amber rounded-full mx-auto mb-4" aria-hidden="true" />
            <SectionLabel>Start Today</SectionLabel>
          </motion.div>

          {/* Headline */}
          <motion.h2
            variants={itemVariants}
            className="font-display font-semibold text-cream leading-[1.1] mb-6"
            style={{ fontSize: 'clamp(2.2rem, 5.5vw, 4.2rem)' }}
          >
            Ready to Land Your<br />
            <em className="text-amber">Sponsored Job?</em>
          </motion.h2>

          {/* Sub copy */}
          <motion.p
            variants={itemVariants}
            className="font-body text-base text-muted leading-relaxed max-w-xl mb-10"
          >
            Book a free 15-minute call. We&rsquo;ll map out the exact route, timeline,
            and next steps for your specific situation — no obligation.
          </motion.p>

          {/* CTA pair */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            <Button
              href={EXTERNAL_URLS.bookCall}
              variant="primary"
              className="text-[0.95rem] px-8"
            >
              Book Free Strategy Call &rarr;
            </Button>
            <Button href="#services" variant="ghost">
              View All Services
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
