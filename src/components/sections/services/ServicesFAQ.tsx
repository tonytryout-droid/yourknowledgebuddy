'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { cn } from '@/lib/utils'

// ─── Framer Motion variants ───────────────────────────────────────────────────

const headerVariants = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

const containerVariants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.07 } },
}

const itemVariants = {
  hidden:  { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
}

const answerVariants = {
  hidden:  { height: 0, opacity: 0 },
  visible: { height: 'auto', opacity: 1, transition: { duration: 0.28, ease: 'easeOut' } },
  exit:    { height: 0, opacity: 0, transition: { duration: 0.2, ease: 'easeIn' } },
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const FAQS = [
  {
    id: 'who-is-this-for',
    question: 'Who is this for?',
    answer:
      'International professionals who want to work in the UK, Canada, or Australia and need expert guidance on visa eligibility, employer targeting, and job search strategy. We work with software engineers, healthcare workers, finance professionals, and others across a wide range of industries.',
  },
  {
    id: 'not-legal-advice',
    question: 'Is this legal immigration advice?',
    answer:
      'No. Our coaching is general guidance based on personal experience navigating the same routes. For formal immigration advice, always consult an OISC-regulated adviser. What we offer is the practical knowledge that immigration lawyers often do not cover — how to actually find jobs, which employers sponsor, and what makes a CV succeed.',
  },
  {
    id: 'guarantee',
    question: 'Do you guarantee a job or visa approval?',
    answer:
      'No. No ethical advisor can guarantee an outcome — and any who do should be avoided. What we guarantee is a clear, personalised strategy based on your real profile and a coach who has done this personally. Our 92% success rate reflects clients who followed through on their action plans.',
  },
  {
    id: 'which-session',
    question: 'Which session should I book?',
    answer:
      'If you have a specific, narrow question — book the 15-min call or the async Q&A. If you are at an early stage and want a full picture of your options, routes, and a plan you can act on immediately, book the 45-min Full Consultation + CV Review. Most first-time clients choose the 45-min session.',
  },
  {
    id: 'how-soon',
    question: 'How soon can I get a session?',
    answer:
      'Session availability is shown live on the booking page. Most clients get a session within 3–5 business days. The async written Q&A has a 24-hour response window and requires no scheduling.',
  },
  {
    id: 'what-countries',
    question: 'Which countries do you cover?',
    answer:
      'United Kingdom (Skilled Worker Visa, Graduate Route, Global Talent), Canada (Express Entry, Provincial Nominee Programs), Australia (Skilled Independent, Employer Nomination Scheme), Ireland, and New Zealand. We have personal experience with all five.',
  },
]

// ─── FAQ item ─────────────────────────────────────────────────────────────────

function FAQItem({ item, isOpen, onToggle }: {
  item: typeof FAQS[0]
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <motion.div
      variants={itemVariants}
      className="border-b border-white/[0.08] last:border-b-0"
    >
      <button
        onClick={onToggle}
        className={cn(
          'w-full flex items-center justify-between gap-4 py-5 text-left',
          'font-body text-sm font-medium transition-colors duration-150',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber rounded-sm',
          isOpen ? 'text-cream' : 'text-cream/80 hover:text-cream'
        )}
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${item.id}`}
      >
        <span className="leading-snug" style={{ fontSize: 'clamp(0.9rem, 1.5vw, 1rem)' }}>
          {item.question}
        </span>
        <span
          className={cn(
            'shrink-0 flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-200',
            isOpen
              ? 'border-amber/50 bg-amber/10 text-amber rotate-45'
              : 'border-white/[0.12] bg-white/[0.04] text-muted'
          )}
          aria-hidden="true"
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <line x1="6" y1="1" x2="6" y2="11" />
            <line x1="1" y1="6" x2="11" y2="6" />
          </svg>
        </span>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`faq-answer-${item.id}`}
            variants={answerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="overflow-hidden"
          >
            <p className="font-body text-sm leading-relaxed text-muted pb-5 pr-12">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// ─── Section ──────────────────────────────────────────────────────────────────

export function ServicesFAQ() {
  const { ref, inView } = useScrollReveal<HTMLElement>()
  const [openId, setOpenId] = useState<string | null>('which-session')

  function toggle(id: string) {
    setOpenId((prev) => (prev === id ? null : id))
  }

  return (
    <section
      ref={ref}
      id="faq"
      className="relative bg-navy2 py-24 overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-16 items-start">

          {/* Left — header */}
          <motion.div
            variants={headerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="lg:sticky lg:top-32"
          >
            <div className="w-12 h-0.5 bg-amber rounded-full mb-4" aria-hidden="true" />
            <SectionLabel>Common Questions</SectionLabel>
            <h2
              className="mt-3 font-display font-semibold text-cream leading-tight mb-5"
              style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)' }}
            >
              Frequently Asked
            </h2>
            <p className="font-body text-sm leading-relaxed text-muted">
              Still have a question not listed here? Use the async Q&A service for
              a detailed written response within 24 hours.
            </p>
          </motion.div>

          {/* Right — accordion */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="border-t border-white/[0.08]"
          >
            {FAQS.map((item) => (
              <FAQItem
                key={item.id}
                item={item}
                isOpen={openId === item.id}
                onToggle={() => toggle(item.id)}
              />
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  )
}
