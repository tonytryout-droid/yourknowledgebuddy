'use client'

import { motion } from 'framer-motion'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Button } from '@/components/ui/Button'
import { EXTERNAL_URLS } from '@/lib/constants'
import { cn } from '@/lib/utils'

// ─── Framer Motion variants ───────────────────────────────────────────────────

const headerVariants = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

const containerVariants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const cardVariants = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

// ─── Stream data ──────────────────────────────────────────────────────────────

const STREAMS = [
  {
    id: 'consulting',
    eyebrow: 'Revenue Stream 01',
    title: 'Immigration & Career Consulting',
    description:
      'High-stakes, high-touch 1-on-1 sessions designed for professionals making a permanent career and life transition. Every session is bespoke to your background, visa eligibility, and target role.',
    highlights: [
      'Visa route mapping tailored to your qualifications',
      'CV rewritten for sponsor-register employers',
      'Interview coaching for UK & Commonwealth markets',
      'Clear 30-day action plan with prioritised steps',
    ],
    cta: { label: 'View Pricing', href: '#consultation-tiers', external: false },
    accent: 'amber' as const,
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-8 w-8" aria-hidden="true">
        <circle cx="16" cy="10" r="5" />
        <path d="M4 26c0-6.627 5.373-12 12-12s12 5.373 12 12" />
        <path d="M24 18l2.5 2.5L30 17" />
      </svg>
    ),
  },
  {
    id: 'education',
    eyebrow: 'Revenue Stream 02',
    title: 'Educational Content & Community',
    description:
      'A growing library of long-form guides, video walkthroughs, and community knowledge. Designed for the self-directed professional who wants the roadmap before booking a call.',
    highlights: [
      'Country-specific visa & job market guides',
      'YouTube channel with 600+ subscribers',
      'Free CV and cover letter templates',
      'Practical blog updated with 2026 requirements',
    ],
    cta: { label: 'Watch on YouTube', href: EXTERNAL_URLS.youtube, external: true },
    accent: 'green' as const,
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-8 w-8" aria-hidden="true">
        <rect x="3" y="5" width="26" height="18" rx="2" />
        <path d="M3 23l29 0" />
        <path d="M13 29h6" />
        <polygon points="13,12 21,16 13,20" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    id: 'digital',
    eyebrow: 'Revenue Stream 03',
    title: 'CV Writing & Digital Services',
    description:
      'Standalone written deliverables for clients who need polished professional assets without a live session. Fast turnaround, ATS-optimised, and authored by people who have seen what sponsoring employers actually hire.',
    highlights: [
      'ATS-optimised CV for international roles',
      'LinkedIn profile overhaul',
      'Async written Q&A responses (£15)',
      'Cover letter templates and custom edits',
    ],
    cta: { label: 'Ask a Question', href: EXTERNAL_URLS.serviceQuestion, external: true },
    accent: 'muted' as const,
    icon: (
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-8 w-8" aria-hidden="true">
        <rect x="4" y="3" width="24" height="28" rx="2" />
        <path d="M10 10h12M10 15h12M10 20h8" />
        <path d="M21 22l6 6" />
        <circle cx="19.5" cy="22.5" r="3.5" />
      </svg>
    ),
  },
]

// ─── Stream card ──────────────────────────────────────────────────────────────

function StreamCard({ stream }: { stream: typeof STREAMS[0] }) {
  const accentClasses = {
    amber: 'text-amber border-amber/30 bg-amber/10',
    green: 'text-green border-green/30 bg-green/10',
    muted: 'text-cream/60 border-white/[0.12] bg-white/[0.04]',
  }
  const accentBorderClasses = {
    amber: 'hover:border-amber/35',
    green: 'hover:border-green/25',
    muted: 'hover:border-white/20',
  }
  const eyebrowClasses = {
    amber: 'text-amber',
    green: 'text-green',
    muted: 'text-muted',
  }

  return (
    <motion.div
      variants={cardVariants}
      className={cn(
        'group relative flex flex-col rounded-xl border bg-navy2/80 p-8 transition-all duration-300',
        'border-white/[0.09] hover:-translate-y-1',
        accentBorderClasses[stream.accent],
        'hover:shadow-[0_16px_48px_rgba(0,0,0,0.25)]'
      )}
    >
      {/* Eyebrow */}
      <p className={cn('font-body text-[0.68rem] font-semibold uppercase tracking-eyebrow mb-5', eyebrowClasses[stream.accent])}>
        {stream.eyebrow}
      </p>

      {/* Icon */}
      <div className={cn('mb-5 flex h-16 w-16 items-center justify-center rounded-xl border', accentClasses[stream.accent])}>
        {stream.icon}
      </div>

      {/* Title */}
      <h3
        className="font-display font-semibold text-cream leading-snug mb-4"
        style={{ fontSize: 'clamp(1.2rem, 2vw, 1.45rem)' }}
      >
        {stream.title}
      </h3>

      {/* Description */}
      <p className="font-body text-sm leading-relaxed text-muted mb-6 flex-grow">
        {stream.description}
      </p>

      {/* Highlights */}
      <ul className="mb-8 flex flex-col gap-2.5 list-none">
        {stream.highlights.map((item) => (
          <li key={item} className="flex items-start gap-2.5">
            <span className={cn('font-bold text-sm shrink-0 mt-0.5', eyebrowClasses[stream.accent])} aria-hidden="true">
              &#10003;
            </span>
            <span className="font-body text-sm leading-snug text-cream/75">{item}</span>
          </li>
        ))}
      </ul>

      {/* CTA */}
      <Button
        href={stream.cta.href}
        variant="ghost"
        className="mt-auto w-full justify-center"
      >
        {stream.cta.label} &rarr;
      </Button>
    </motion.div>
  )
}

// ─── Section ──────────────────────────────────────────────────────────────────

export function ServiceStreams() {
  const { ref, inView } = useScrollReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      id="service-streams"
      className="relative bg-navy py-24 overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          variants={headerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mb-16 max-w-2xl"
        >
          <div className="w-12 h-0.5 bg-amber rounded-full mb-4" aria-hidden="true" />
          <SectionLabel>What We Offer</SectionLabel>
          <h2
            className="mt-3 font-display font-semibold text-cream leading-tight"
            style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)' }}
          >
            Three Ways We Can Help You
          </h2>
          <p className="mt-4 font-body text-base leading-relaxed text-muted max-w-prose">
            From a free YouTube guide to a full 1-on-1 consultation — pick the entry
            point that matches where you are right now.
          </p>
        </motion.div>

        {/* Stream cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6 items-stretch"
        >
          {STREAMS.map((stream) => (
            <StreamCard key={stream.id} stream={stream} />
          ))}
        </motion.div>

      </div>
    </section>
  )
}
