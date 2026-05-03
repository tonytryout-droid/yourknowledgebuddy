'use client'

import { motion } from 'framer-motion'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Badge } from '@/components/ui/Badge'
import { EXTERNAL_URLS } from '@/lib/constants'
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

// ─── Resource data ────────────────────────────────────────────────────────────

const RESOURCES = [
  {
    id: 'uk-cv-guide',
    type: 'Blog Guide',
    badge: 'updated' as const,
    badgeLabel: 'Updated 2026',
    title: 'How to Format Your CV for UK Employers',
    description: 'The differences between an international CV and a UK CV that passes ATS filters and gets recruiters to respond.',
    href: 'https://www.yourknowledgebuddy.com/blog',
    external: true,
  },
  {
    id: 'uk-sponsor-register',
    type: 'Blog Guide',
    badge: 'updated' as const,
    badgeLabel: 'Updated 2026',
    title: 'How to Use the UK Sponsor Register Effectively',
    description: 'Why most job seekers use the register wrong — and the strategy that surfaces real, actively recruiting sponsors.',
    href: 'https://www.yourknowledgebuddy.com/blog',
    external: true,
  },
  {
    id: 'uk-youtube',
    type: 'YouTube',
    badge: 'pill' as const,
    badgeLabel: 'Video Series',
    title: 'UK Job Search for International Professionals',
    description: 'A full video playlist covering Skilled Worker eligibility, CV strategy, interview prep, and the post-offer visa process.',
    href: EXTERNAL_URLS.youtube,
    external: true,
  },
]

// ─── Resource card ────────────────────────────────────────────────────────────

function ResourceCard({ resource }: { resource: typeof RESOURCES[0] }) {
  return (
    <motion.a
      variants={cardVariants}
      href={resource.href}
      target={resource.external ? '_blank' : undefined}
      rel={resource.external ? 'noopener noreferrer' : undefined}
      className={cn(
        'group flex flex-col rounded-xl border border-white/[0.09] bg-navy2/80 overflow-hidden',
        'hover:-translate-y-1 hover:border-amber/30 transition-all duration-200',
        'hover:shadow-[0_12px_40px_rgba(0,0,0,0.25)]',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber focus-visible:ring-offset-2 focus-visible:ring-offset-navy'
      )}
    >
      {/* Card header — colour strip */}
      <div className="h-2 bg-gradient-to-r from-amber/40 via-amber/20 to-transparent" aria-hidden="true" />

      <div className="flex flex-col flex-grow p-6">
        <div className="flex items-center gap-2 mb-4">
          <span className="font-body text-[0.68rem] font-semibold uppercase tracking-eyebrow text-amber">
            {resource.type}
          </span>
          <Badge variant={resource.badge}>{resource.badgeLabel}</Badge>
        </div>

        <h3
          className="font-display font-semibold text-cream leading-snug mb-3 group-hover:text-amber/90 transition-colors"
          style={{ fontSize: 'clamp(1.05rem, 1.8vw, 1.2rem)' }}
        >
          {resource.title}
        </h3>

        <p className="font-body text-sm leading-relaxed text-muted flex-grow mb-5">
          {resource.description}
        </p>

        <span className="font-body text-sm font-semibold text-amber/80 group-hover:text-amber transition-colors">
          Read more &rarr;
        </span>
      </div>
    </motion.a>
  )
}

// ─── Section ──────────────────────────────────────────────────────────────────

export function UKResources() {
  const { ref, inView } = useScrollReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      id="uk-resources"
      className="relative bg-navy py-24 overflow-hidden"
    >
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          variants={headerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mb-16 max-w-2xl"
        >
          <div className="w-12 h-0.5 bg-amber rounded-full mb-4" aria-hidden="true" />
          <SectionLabel>Free Resources</SectionLabel>
          <h2
            className="mt-3 font-display font-semibold text-cream leading-tight"
            style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)' }}
          >
            Guides & Videos for the UK Route
          </h2>
          <p className="mt-4 font-body text-base leading-relaxed text-muted max-w-prose">
            Start with the free resources. When you are ready for a personalised plan,
            book a consultation and we will take it from there.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-3 gap-5"
        >
          {RESOURCES.map((resource) => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </motion.div>

      </div>
    </section>
  )
}
