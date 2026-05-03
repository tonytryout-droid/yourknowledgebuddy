'use client'

import { motion } from 'framer-motion'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { services, type Service } from '@/data/services'
import { cn } from '@/lib/utils'

// ─── Framer Motion variants ───────────────────────────────────────────────────

const containerVariants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.09 } },
}

const cardVariants = {
  hidden:  { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

const headerVariants = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

// ─── Icons ────────────────────────────────────────────────────────────────────

const iconMap = {
  message: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-6 w-6" aria-hidden="true">
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8A2.5 2.5 0 0 1 17.5 16H10l-4.5 4V16h-1A2.5 2.5 0 0 1 2 13.5v-8A2.5 2.5 0 0 1 4.5 3" />
    </svg>
  ),
  flash: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-6 w-6" aria-hidden="true">
      <path d="M13 2 5.5 13h5L9 22l7.5-11h-5L13 2Z" />
    </svg>
  ),
  strategy: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-6 w-6" aria-hidden="true">
      <path d="M3 4h18v14H3zM7 20h10" />
      <path d="m8 10 3-3 2.5 2.5L17 6" />
      <path d="M17 6h-3M17 6v3" />
    </svg>
  ),
  target: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="h-6 w-6" aria-hidden="true">
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </svg>
  ),
} as const

function ServiceBadge({ badge }: { badge: Service['badge'] }) {
  if (badge === 'popular') return <Badge variant="popular">Most Popular</Badge>
  if (badge === 'async')   return <Badge variant="pill">Written &middot; Async</Badge>
  return <Badge variant="role">1-on-1 Call</Badge>
}

// ─── Tier card ────────────────────────────────────────────────────────────────

function TierCard({ service, index }: { service: Service; index: number }) {
  return (
    <motion.div
      variants={cardVariants}
      className={cn(
        'group relative flex flex-col rounded-xl border transition-all duration-300 hover:-translate-y-1.5',
        service.featured
          ? [
              'border-amber/40 bg-gradient-to-b from-navy3 to-navy2',
              'shadow-[0_0_0_1px_rgba(232,160,32,0.2),0_20px_60px_rgba(0,0,0,0.3)]',
              'hover:shadow-[0_0_0_1px_rgba(232,160,32,0.45),0_30px_80px_rgba(232,160,32,0.12)]',
            ].join(' ')
          : [
              'border-white/[0.09] bg-navy2/80',
              'hover:border-amber/30 hover:shadow-[0_12px_40px_rgba(0,0,0,0.25)]',
            ].join(' ')
      )}
    >
      {/* Decorative index */}
      <span
        className="absolute top-5 right-5 font-display text-[2.5rem] font-bold leading-none select-none pointer-events-none"
        style={{ color: service.featured ? 'rgba(232,160,32,0.10)' : 'rgba(255,255,255,0.05)' }}
        aria-hidden="true"
      >
        {String(index + 1).padStart(2, '0')}
      </span>

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-5">
          <ServiceBadge badge={service.badge} />
        </div>

        <div
          className={cn(
            'mb-5 flex h-14 w-14 shrink-0 items-center justify-center rounded-xl',
            service.featured
              ? 'bg-amber/15 border border-amber/35 text-amber'
              : 'bg-white/[0.05] border border-white/[0.1] text-amber/80'
          )}
        >
          {iconMap[service.iconKey]}
        </div>

        <h3
          className="font-display font-semibold text-cream leading-snug mb-3"
          style={{ fontSize: 'clamp(1.1rem, 2vw, 1.35rem)' }}
        >
          {service.title}
        </h3>

        <div className="mb-3 flex items-baseline gap-1.5">
          <span className="font-body text-sm leading-none text-cream/55">GBP</span>
          <span className="font-display text-[2.2rem] font-semibold text-amber leading-none">
            {service.price}
          </span>
          <span className="font-body text-xs text-muted">
            &frasl; {service.durationLabel ?? `${service.duration} min`}
          </span>
        </div>

        <p className="font-body text-sm leading-relaxed text-muted mb-5">
          {service.description}
        </p>

        <ul className="mb-7 flex flex-grow flex-col gap-2.5 list-none">
          {service.features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5">
              <span className="text-green font-bold text-sm shrink-0 mt-0.5" aria-hidden="true">
                &#10003;
              </span>
              <span className="font-body text-sm leading-snug text-cream/80">{feature}</span>
            </li>
          ))}
        </ul>

        <Button
          href={service.href}
          variant={service.featured ? 'primary' : 'ghost'}
          className="mt-auto w-full justify-center"
          onClick={() => console.log(`CTA click: ${service.id}`)}
        >
          Book This Session &rarr;
        </Button>
      </div>
    </motion.div>
  )
}

// ─── Section ──────────────────────────────────────────────────────────────────

export function ConsultationTiers() {
  const { ref, inView } = useScrollReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      id="consultation-tiers"
      className="relative bg-navy2 py-24 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] rounded-full bg-amber/[0.04] blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          variants={headerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mb-16"
        >
          <div className="w-12 h-0.5 bg-amber rounded-full mb-4" aria-hidden="true" />
          <SectionLabel>Consultation Pricing</SectionLabel>
          <h2
            className="mt-3 font-display font-semibold text-cream leading-tight max-w-2xl"
            style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)' }}
          >
            Pick the Session That Fits You
          </h2>
          <p className="mt-4 max-w-prose font-body text-base leading-relaxed text-muted">
            All sessions are 1-on-1 with Sarika or Adi. Anchored at £15 for a quick
            written answer, up to £75 for our most comprehensive consultation. Most
            clients start with the 45-min session.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 lg:gap-6 items-stretch"
        >
          {services.map((service, i) => (
            <TierCard key={service.id} service={service} index={i} />
          ))}
        </motion.div>

        {/* Anchoring note */}
        <motion.p
          variants={headerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mt-10 text-center font-body text-sm text-muted"
        >
          All prices in GBP &middot; No subscription, no hidden upsells &middot; Book and cancel any time
        </motion.p>

      </div>
    </section>
  )
}
