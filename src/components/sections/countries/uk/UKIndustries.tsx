'use client'

import { motion } from 'framer-motion'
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
  visible: { transition: { staggerChildren: 0.08 } },
}

const cardVariants = {
  hidden:  { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
}

// ─── Industry data ────────────────────────────────────────────────────────────

const INDUSTRIES = [
  {
    id: 'tech',
    icon: '💻',
    name: 'Technology & Digital',
    sponsorActivity: 'Very High',
    sponsorColor: 'text-amber',
    roles: ['Software Engineers', 'Data Scientists', 'DevOps / Cloud', 'Product Managers', 'Cybersecurity'],
    note: 'London & Manchester are European tech hubs with 8,000+ licensed sponsors including Amazon, Google, HSBC.',
  },
  {
    id: 'healthcare',
    icon: '🏥',
    name: 'Healthcare & NHS',
    sponsorActivity: 'Very High',
    sponsorColor: 'text-amber',
    roles: ['Registered Nurses', 'Doctors / GPs', 'Allied Health Professionals', 'Pharmacists', 'Mental Health Workers'],
    note: 'NHS trusts and CQC-regulated providers are among the UK\'s largest international recruiters.',
  },
  {
    id: 'finance',
    icon: '🏦',
    name: 'Finance & FinTech',
    sponsorActivity: 'High',
    sponsorColor: 'text-green',
    roles: ['Investment Bankers', 'Risk Analysts', 'Compliance Officers', 'Quantitative Analysts', 'FinTech Engineers'],
    note: 'City of London and Canary Wharf host the European HQs of most global financial institutions.',
  },
  {
    id: 'engineering',
    icon: '⚙️',
    name: 'Engineering',
    sponsorActivity: 'High',
    sponsorColor: 'text-green',
    roles: ['Civil Engineers', 'Mechanical Engineers', 'Electrical Engineers', 'Structural Designers', 'Project Managers'],
    note: 'Major infrastructure projects (HS2, renewable energy) are driving sustained demand for international engineers.',
  },
  {
    id: 'education',
    icon: '🎓',
    name: 'Education',
    sponsorActivity: 'Moderate',
    sponsorColor: 'text-muted',
    roles: ['Secondary Teachers (STEM)', 'University Lecturers', 'Special Educational Needs', 'EFL / ESOL Teachers', 'Researchers'],
    note: 'UK universities are major sponsor-register employers, particularly for STEM and research roles.',
  },
  {
    id: 'legal',
    icon: '⚖️',
    name: 'Legal & Professional Services',
    sponsorActivity: 'Moderate',
    sponsorColor: 'text-muted',
    roles: ['Solicitors', 'Barristers (qualified abroad)', 'Paralegals', 'Chartered Accountants', 'Management Consultants'],
    note: 'Law firms and Big 4 firms are active sponsors for commercially qualified professionals with overseas expertise.',
  },
]

// ─── Industry card ────────────────────────────────────────────────────────────

function IndustryCard({ industry }: { industry: typeof INDUSTRIES[0] }) {
  return (
    <motion.div
      variants={cardVariants}
      className={cn(
        'group flex flex-col rounded-xl border border-white/[0.09] bg-navy/60 p-6 transition-all duration-300',
        'hover:-translate-y-1 hover:border-amber/25 hover:shadow-[0_12px_40px_rgba(0,0,0,0.2)]'
      )}
    >
      {/* Icon + title row */}
      <div className="flex items-start gap-4 mb-4">
        <span className="text-3xl shrink-0 select-none" aria-hidden="true">
          {industry.icon}
        </span>
        <div className="min-w-0">
          <h3
            className="font-display font-semibold text-cream leading-snug"
            style={{ fontSize: 'clamp(1rem, 1.8vw, 1.15rem)' }}
          >
            {industry.name}
          </h3>
          <p className={cn('font-body text-xs font-semibold mt-1', industry.sponsorColor)}>
            Sponsor Activity: {industry.sponsorActivity}
          </p>
        </div>
      </div>

      {/* Common roles */}
      <ul className="mb-4 flex flex-wrap gap-1.5 list-none">
        {industry.roles.map((role) => (
          <li
            key={role}
            className="px-2.5 py-1 rounded-full border border-white/[0.1] bg-white/[0.04] font-body text-[0.7rem] font-medium text-cream/65"
          >
            {role}
          </li>
        ))}
      </ul>

      {/* Note */}
      <p className="font-body text-xs leading-relaxed text-muted mt-auto">
        {industry.note}
      </p>
    </motion.div>
  )
}

// ─── Section ──────────────────────────────────────────────────────────────────

export function UKIndustries() {
  const { ref, inView } = useScrollReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      id="uk-industries"
      className="relative bg-navy py-24 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-amber/[0.04] blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          variants={headerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mb-16 max-w-2xl"
        >
          <div className="w-12 h-0.5 bg-amber rounded-full mb-4" aria-hidden="true" />
          <SectionLabel>Industries</SectionLabel>
          <h2
            className="mt-3 font-display font-semibold text-cream leading-tight"
            style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)' }}
          >
            Where the UK Hires Internationally
          </h2>
          <p className="mt-4 font-body text-base leading-relaxed text-muted max-w-prose">
            Not all sectors sponsor at equal rates. Here are the industries with the
            most active international recruiting, and the roles within them that appear
            most frequently on the sponsor register.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
        >
          {INDUSTRIES.map((industry) => (
            <IndustryCard key={industry.id} industry={industry} />
          ))}
        </motion.div>

      </div>
    </section>
  )
}
