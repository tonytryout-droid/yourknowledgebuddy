'use client'

import { motion } from 'framer-motion'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'

// ─── Framer Motion variants — defined at file top per design skill ────────────

const headerVariants = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

const containerVariants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.13 } },
}

const stepVariants = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const STEPS = [
  {
    number: '01',
    title: 'Discover Your Route',
    description:
      'A free strategy call maps the right visa pathway and realistic timeline for your background, skills, and target country.',
    detail: 'No cookie-cutter answers — your situation, your route.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-7 w-7" aria-hidden="true">
        <circle cx="11" cy="11" r="8" />
        <path d="m21 21-4.35-4.35" />
        <path d="M11 8v6M8 11h6" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Build Your Strategy',
    description:
      'We rewrite your CV for ATS and sponsoring employers, identify real opportunities on the sponsor register, and hand you a 30-day action plan.',
    detail: 'Precision over volume — fewer applications, better results.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-7 w-7" aria-hidden="true">
        <path d="M2 20h20M6 20V10l6-6 6 6v10" />
        <rect x="10" y="14" width="4" height="6" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Land Your Offer',
    description:
      'Interview coaching, negotiation guidance, and post-offer support until your visa is approved and you are working where you want to be.',
    detail: 'We stay with you — right up to your start date.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-7 w-7" aria-hidden="true">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
  },
]

// ─── Step card ────────────────────────────────────────────────────────────────

function StepCard({ step, isLast }: { step: typeof STEPS[0]; isLast: boolean }) {
  return (
    <motion.div variants={stepVariants} className="relative flex flex-col">
      {/* Connector line — only between cards, hidden on last */}
      {!isLast && (
        <div
          className="hidden lg:block absolute top-10 left-full w-full h-px z-0"
          aria-hidden="true"
          style={{
            background:
              'linear-gradient(to right, rgba(232,160,32,0.35) 0%, rgba(232,160,32,0.08) 60%, transparent 100%)',
            width: 'calc(100% - 4rem)',
            left: '4rem',
          }}
        />
      )}

      {/* Step number badge */}
      <div className="mb-6 flex items-center gap-4">
        <div
          className="relative z-10 flex h-[4.5rem] w-[4.5rem] shrink-0 items-center justify-center rounded-2xl border border-amber/30 bg-amber/10"
          style={{ boxShadow: '0 0 0 8px rgba(232,160,32,0.04)' }}
        >
          <span className="font-display text-xl font-bold text-amber leading-none select-none">
            {step.number}
          </span>
        </div>
        {/* Mobile connector line */}
        {!isLast && (
          <div
            className="lg:hidden h-px flex-1"
            aria-hidden="true"
            style={{
              background:
                'linear-gradient(to right, rgba(232,160,32,0.3), transparent)',
            }}
          />
        )}
      </div>

      {/* Icon */}
      <div className="mb-4 text-amber/80">
        {step.icon}
      </div>

      {/* Content */}
      <h3
        className="font-display font-semibold text-cream leading-snug mb-3"
        style={{ fontSize: 'clamp(1.15rem, 2vw, 1.35rem)' }}
      >
        {step.title}
      </h3>
      <p className="font-body text-sm leading-relaxed text-muted mb-4 flex-grow">
        {step.description}
      </p>
      <p className="font-body text-xs font-semibold text-amber/80 italic">
        {step.detail}
      </p>
    </motion.div>
  )
}

// ─── Section ──────────────────────────────────────────────────────────────────

export function Process() {
  const { ref, inView } = useScrollReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      id="process"
      className="relative bg-navy2 py-24 overflow-hidden"
    >
      {/* Ambient centre glow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber/20 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] rounded-full bg-amber/[0.04] blur-[80px]"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mb-16 max-w-2xl"
        >
          <div className="w-12 h-0.5 bg-amber rounded-full mb-4" aria-hidden="true" />
          <SectionLabel>How It Works</SectionLabel>
          <h2
            className="mt-3 font-display font-semibold text-cream leading-tight"
            style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)' }}
          >
            Three Steps From Here to Abroad
          </h2>
          <p className="mt-4 font-body text-base leading-relaxed text-muted max-w-prose">
            Most professionals spend 12+ months stuck in research loops. Our structured
            three-step process compresses that into weeks with a clear plan and expert
            support at each stage.
          </p>
        </motion.div>

        {/* Steps grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12"
        >
          {STEPS.map((step, i) => (
            <StepCard key={step.number} step={step} isLast={i === STEPS.length - 1} />
          ))}
        </motion.div>

        {/* Bottom note */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mt-16 pt-8 border-t border-white/[0.07] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <p className="font-body text-sm text-muted max-w-md">
            All sessions are 1-on-1 with Sarika or Adi. You will always speak to someone
            who has personally navigated the process you are in.
          </p>
          <div className="flex items-center gap-2 shrink-0">
            <span className="inline-flex h-2 w-2 rounded-full bg-green animate-pulse-dot" aria-hidden="true" />
            <span className="font-body text-sm font-medium text-green">
              Currently accepting clients
            </span>
          </div>
        </motion.div>

      </div>
    </section>
  )
}
