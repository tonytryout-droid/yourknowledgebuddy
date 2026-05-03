'use client'

import { motion } from 'framer-motion'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Badge } from '@/components/ui/Badge'
import { cn } from '@/lib/utils'

// ─── Framer Motion variants ───────────────────────────────────────────────────

const headerVariants = {
  hidden:  { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

const containerVariants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.09 } },
}

const cardVariants = {
  hidden:  { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

// ─── Visa route data ──────────────────────────────────────────────────────────

const VISA_ROUTES = [
  {
    id: 'skilled-worker',
    name: 'Skilled Worker Visa',
    tag: 'Most Common',
    tagVariant: 'popular' as const,
    summary:
      'The primary route for internationally recruited professionals. Requires a job offer from a UK-licensed sponsor at or above the going rate for that occupation.',
    requirements: [
      'Job offer from a licensed UK sponsor',
      'Salary at or above £30,700 (general threshold)',
      'Occupation on the eligible roles list',
      'English language B1 level or equivalent',
    ],
    timeframe: 'Decision in ~8 weeks',
    settlement: 'ILR eligible after 5 years',
  },
  {
    id: 'graduate-route',
    name: 'Graduate Route',
    tag: 'Post-Study',
    tagVariant: 'role' as const,
    summary:
      'For international students who have completed a UK degree. Allows 2 years of open work rights (3 for PhD), with no job offer required.',
    requirements: [
      'UK bachelor\'s or higher degree from a licensed provider',
      'Applied within the CAS validity period',
      'No salary minimum, no sponsor needed',
      'Can switch to Skilled Worker from within the UK',
    ],
    timeframe: '2–3 years open work rights',
    settlement: 'Must switch to a points-based route for ILR',
  },
  {
    id: 'global-talent',
    name: 'Global Talent Visa',
    tag: 'Fast-Track',
    tagVariant: 'visa' as const,
    summary:
      'For leaders and potential leaders in digital technology, arts, science, and humanities. Endorsed by recognised bodies — faster settlement, no job offer needed.',
    requirements: [
      'Endorsement from approved body (e.g. Tech Nation, Royal Society)',
      'Evidence of exceptional talent or promise',
      'No salary threshold or employer sponsorship',
      'Highly competitive — requires strong portfolio',
    ],
    timeframe: 'Endorsement: 8 weeks; Visa: 3 weeks',
    settlement: 'ILR eligible after 3 years (leader) or 5 (promise)',
  },
  {
    id: 'health-care',
    name: 'Health & Care Worker Visa',
    tag: 'NHS / Social Care',
    tagVariant: 'role' as const,
    summary:
      'A sub-category of the Skilled Worker route with reduced visa fees and faster processing for doctors, nurses, and AHP roles in the NHS and social care.',
    requirements: [
      'Qualified doctor, nurse, or AHP',
      'Job offer from NHS, NHS supplier, or CQC-regulated care',
      'Salary at or above the Healthcare going rate',
      'Recognised overseas qualification',
    ],
    timeframe: 'Same-day processing for NHS roles possible',
    settlement: 'ILR eligible after 5 years',
  },
  {
    id: 'scale-up',
    name: 'Scale-up Visa',
    tag: 'High Growth',
    tagVariant: 'pill' as const,
    summary:
      'For high-skilled workers joining fast-growing UK companies. After 6 months with the endorsing employer, you gain open work rights for a further 2.5 years.',
    requirements: [
      'Job offer from a qualifying scale-up business',
      'Salary of at least £36,700 or the going rate (whichever is higher)',
      'Occupation on the eligible roles list',
      'Employer must hold Scale-up status',
    ],
    timeframe: 'Visa in ~3–8 weeks',
    settlement: 'No direct ILR path — must switch to Skilled Worker',
  },
  {
    id: 'ict',
    name: 'Senior or Specialist Worker',
    tag: 'Intra-Company',
    tagVariant: 'pill' as const,
    summary:
      'Formerly the Intra-Company Transfer route. For employees transferring to a UK office of an overseas employer in a senior or specialist role.',
    requirements: [
      'Currently employed overseas by the UK-linked organisation',
      'Salary at or above £45,800 or going rate (whichever higher)',
      'Senior manager, specialist role, or graduate trainee',
      '12-month employment rule for most applicants',
    ],
    timeframe: 'Typically 3–8 weeks',
    settlement: 'ILR not available on this route',
  },
]

// ─── Route card ───────────────────────────────────────────────────────────────

function RouteCard({ route }: { route: typeof VISA_ROUTES[0] }) {
  return (
    <motion.div
      variants={cardVariants}
      className={cn(
        'group flex flex-col rounded-xl border border-white/[0.09] bg-navy2/80 p-6 transition-all duration-300',
        'hover:-translate-y-1 hover:border-amber/30 hover:shadow-[0_12px_40px_rgba(0,0,0,0.25)]'
      )}
    >
      {/* Badge */}
      <div className="mb-4">
        <Badge variant={route.tagVariant}>{route.tag}</Badge>
      </div>

      {/* Title */}
      <h3
        className="font-display font-semibold text-cream leading-snug mb-3"
        style={{ fontSize: 'clamp(1.05rem, 1.8vw, 1.25rem)' }}
      >
        {route.name}
      </h3>

      {/* Summary */}
      <p className="font-body text-sm leading-relaxed text-muted mb-5 flex-grow">
        {route.summary}
      </p>

      {/* Requirements */}
      <ul className="mb-5 flex flex-col gap-2 list-none">
        {route.requirements.map((req) => (
          <li key={req} className="flex items-start gap-2">
            <span className="text-green font-bold text-xs shrink-0 mt-0.5" aria-hidden="true">
              &#10003;
            </span>
            <span className="font-body text-xs leading-snug text-cream/75">{req}</span>
          </li>
        ))}
      </ul>

      {/* Meta */}
      <div className="flex flex-col gap-1 pt-4 border-t border-white/[0.07]">
        <p className="font-body text-xs text-muted">
          <span className="text-cream/60 font-medium">Timeframe:</span>&nbsp;{route.timeframe}
        </p>
        <p className="font-body text-xs text-muted">
          <span className="text-cream/60 font-medium">Settlement:</span>&nbsp;{route.settlement}
        </p>
      </div>
    </motion.div>
  )
}

// ─── Section ──────────────────────────────────────────────────────────────────

export function UKVisaRoutes() {
  const { ref, inView } = useScrollReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      id="uk-visa-routes"
      className="relative bg-navy2 py-24 overflow-hidden"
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
          <SectionLabel>Visa Routes</SectionLabel>
          <h2
            className="mt-3 font-display font-semibold text-cream leading-tight"
            style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)' }}
          >
            UK Work Visa Pathways in 2026
          </h2>
          <p className="mt-4 font-body text-base leading-relaxed text-muted max-w-prose">
            Six routes cover the vast majority of international professionals. The right
            one depends on your occupation, qualifications, and whether you already have a job offer.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5"
        >
          {VISA_ROUTES.map((route) => (
            <RouteCard key={route.id} route={route} />
          ))}
        </motion.div>

        {/* Disclaimer */}
        <motion.p
          variants={headerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="mt-10 font-body text-xs text-muted/60 text-center max-w-prose mx-auto"
        >
          This is general guidance only — not legal or immigration advice. Rules change
          frequently; always verify current requirements on gov.uk and consult an
          OISC-regulated adviser for your specific situation.
        </motion.p>

      </div>
    </section>
  )
}
