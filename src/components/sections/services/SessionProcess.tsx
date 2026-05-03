'use client'

import { motion } from 'framer-motion'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'

// ─── Framer Motion variants ───────────────────────────────────────────────────

const headerVariants = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

const containerVariants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const stepVariants = {
  hidden:  { opacity: 0, x: -16 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const SESSION_STEPS = [
  {
    number: '01',
    title: 'Book & Share Context',
    body: 'Select a session type and complete a short pre-call form. We review your background before the call so we can skip the small talk.',
  },
  {
    number: '02',
    title: 'Live 1-on-1 Session',
    body: 'A structured, focused conversation with Sarika or Adi. We work through your specific blockers, not a standard presentation.',
  },
  {
    number: '03',
    title: 'Action Plan Delivered',
    body: 'You leave with written next steps. The 45-min session includes a 48-hour email follow-up with resources and a tailored CV review.',
  },
  {
    number: '04',
    title: 'Ongoing Support',
    body: 'Follow-up questions via the async Q&A service. Many clients book a second session after implementing their initial action plan.',
  },
]

// ─── Section ──────────────────────────────────────────────────────────────────

export function SessionProcess() {
  const { ref, inView } = useScrollReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      id="session-process"
      className="relative bg-navy py-24 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-amber/[0.04] blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">

          {/* Left — header */}
          <motion.div
            variants={headerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
          >
            <div className="w-12 h-0.5 bg-amber rounded-full mb-4" aria-hidden="true" />
            <SectionLabel>How a Session Works</SectionLabel>
            <h2
              className="mt-3 font-display font-semibold text-cream leading-tight mb-6"
              style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)' }}
            >
              What Happens After You Book
            </h2>
            <p className="font-body text-base leading-relaxed text-muted max-w-prose mb-8">
              Booking takes 90 seconds. We do the preparation — so your time in the session
              is spent on answers, not background explanations.
            </p>

            {/* Quote block */}
            <div className="border-l-2 border-amber/40 pl-6 py-2">
              <p className="font-display italic text-cream/85 leading-relaxed" style={{ fontSize: 'clamp(1rem, 1.8vw, 1.15rem)' }}>
                &ldquo;The pre-call form alone told me more about what I actually needed
                than six months of solo research.&rdquo;
              </p>
              <p className="mt-3 font-body text-xs text-muted">
                Client, India &rarr; London &middot; Skilled Worker Visa &middot; 2025
              </p>
            </div>
          </motion.div>

          {/* Right — numbered steps */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="flex flex-col gap-0"
          >
            {SESSION_STEPS.map((step, i) => (
              <motion.div
                key={step.number}
                variants={stepVariants}
                className="flex gap-5 group"
              >
                {/* Left column: number + line */}
                <div className="flex flex-col items-center">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-amber/30 bg-amber/10">
                    <span className="font-display text-sm font-bold text-amber leading-none">
                      {step.number}
                    </span>
                  </div>
                  {i < SESSION_STEPS.length - 1 && (
                    <div className="mt-1 mb-1 w-px flex-1 bg-gradient-to-b from-amber/20 to-amber/05 min-h-[2rem]" aria-hidden="true" />
                  )}
                </div>

                {/* Right column: content */}
                <div className={i < SESSION_STEPS.length - 1 ? 'pb-8' : 'pb-0'}>
                  <h3 className="font-display font-semibold text-cream leading-snug mb-2" style={{ fontSize: 'clamp(1rem, 1.8vw, 1.15rem)' }}>
                    {step.title}
                  </h3>
                  <p className="font-body text-sm leading-relaxed text-muted">
                    {step.body}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  )
}
