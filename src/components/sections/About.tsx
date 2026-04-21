'use client'

import { motion } from 'framer-motion'
import { useScrollReveal } from '@/hooks/useScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Button } from '@/components/ui/Button'
import { EXTERNAL_URLS } from '@/lib/constants'
import { cn } from '@/lib/utils'

// ─── Framer Motion variants — defined at file top per design skill ────────────

const leftVariants = {
  hidden:  { opacity: 0, x: -24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const rightVariants = {
  hidden:  { opacity: 0, x: 24 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, delay: 0.15, ease: 'easeOut' } },
}

const statFloatVariants = {
  hidden:  { opacity: 0, scale: 0.85 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, delay: 0.4 + i * 0.12, ease: 'easeOut' },
  }),
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const DESTINATIONS = [
  { code: 'UK', country: 'United Kingdom' },
  { code: 'CA', country: 'Canada' },
  { code: 'AU', country: 'Australia' },
  { code: 'IE', country: 'Ireland' },
  { code: 'NZ', country: 'New Zealand' },
]

const FLOATING_STATS = [
  { number: '600+', label: 'Clients Guided' },
  { number: '92%',  label: 'Success Rate' },
]

// ─── Photo block ──────────────────────────────────────────────────────────────

function PhotoBlock({ inView }: { inView: boolean }) {
  return (
    <motion.div
      variants={leftVariants}
      initial="hidden"
      animate={inView ? 'visible' : 'hidden'}
      className="relative max-w-sm mx-auto lg:max-w-none"
    >
      {/* Photo frame */}
      <div
        className={cn(
          'aspect-[4/5] rounded-2xl overflow-hidden',
          'bg-gradient-to-b from-navy3 via-navy2 to-navy2',
          'flex flex-col items-center justify-center gap-6',
          'border border-white/[0.12]',
          'shadow-[0_32px_80px_rgba(0,0,0,0.4),0_0_0_1px_rgba(255,255,255,0.05)]',
        )}
        aria-label="Sarika and Adi, your immigration coaches"
      >
        {/* Overlapping initials avatars */}
        <div className="flex items-center -space-x-6" aria-hidden="true">
          <div
            className={cn(
              'relative w-28 h-28 rounded-full z-10',
              'bg-gradient-to-br from-amber/55 via-amber/25 to-amber/10',
              'border-[3px] border-navy2',
              'ring-2 ring-amber/40',
              'flex items-center justify-center',
            )}
          >
            <span className="font-display text-3xl font-semibold text-amber select-none">S</span>
          </div>
          <div
            className={cn(
              'relative w-28 h-28 rounded-full',
              'bg-gradient-to-br from-muted/35 via-muted/15 to-muted/5',
              'border-[3px] border-navy2',
              'ring-2 ring-white/10',
              'flex items-center justify-center',
            )}
          >
            <span className="font-display text-3xl font-semibold text-cream/70 select-none">A</span>
          </div>
        </div>

        <div className="text-center px-8">
          <p className="font-display text-xl font-semibold text-cream leading-tight">
            Sarika &amp; Adi
          </p>
          <p className="font-body text-[0.72rem] font-semibold uppercase tracking-eyebrow text-muted mt-2">
            Immigration &amp; Career Coaches
          </p>
        </div>

        {/* Ambient bottom fade */}
        <div
          className="absolute bottom-0 inset-x-0 h-1/3 bg-gradient-to-t from-navy/70 to-transparent pointer-events-none"
          aria-hidden="true"
        />
      </div>

      {/* Floating stat chips */}
      {FLOATING_STATS.map(({ number, label }, i) => (
        <motion.div
          key={label}
          custom={i}
          variants={statFloatVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className={cn(
            'absolute rounded-xl px-5 py-4',
            'bg-amber text-navy',
            'shadow-[0_8px_32px_rgba(232,160,32,0.45)]',
            'border border-amber2/50',
            i === 0
              ? '-bottom-4 -right-4 lg:-right-6'
              : '-top-4 -left-4 lg:-left-6',
          )}
          aria-label={`${number} ${label}`}
        >
          <p className="font-display text-[2rem] font-bold leading-none">{number}</p>
          <p className="font-body text-xs font-semibold mt-1 leading-tight">{label}</p>
        </motion.div>
      ))}
    </motion.div>
  )
}

// ─── Section ──────────────────────────────────────────────────────────────────

export function About() {
  const { ref, inView } = useScrollReveal<HTMLElement>()

  return (
    <section
      ref={ref}
      id="about"
      className="relative bg-navy py-24 overflow-hidden"
    >
      {/* Ambient glow */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 w-[600px] h-[600px] rounded-full bg-amber/[0.04] blur-[100px]"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[420px_1fr] gap-16 lg:gap-24 items-center">

          {/* Left — photo + floating stats */}
          <PhotoBlock inView={inView} />

          {/* Right — bio */}
          <motion.div
            variants={rightVariants}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="lg:pt-0 pt-8"
          >
            {/* Decorative line + label */}
            <div className="w-12 h-0.5 bg-amber rounded-full mb-4" aria-hidden="true" />
            <SectionLabel>Meet Your Coaches</SectionLabel>

            <h2
              className="mt-3 font-display font-semibold text-cream leading-tight mb-6 max-w-xl"
              style={{ fontSize: 'clamp(1.9rem, 3.5vw, 2.8rem)' }}
            >
              We&rsquo;ve Navigated This Ourselves. We Know What Works.
            </h2>

            <div className="flex flex-col gap-5 mb-8 max-w-prose">
              <p className="font-body text-base text-muted leading-relaxed">
                Sarika and Adi did not find a shortcut — they navigated the same
                immigration maze you are in right now. Between them, they have lived
                through the UK Skilled Worker route, Canadian Express Entry, and the
                Australian PR process. Every piece of advice comes from personal
                experience, not a textbook.
              </p>
              <p className="font-body text-base text-muted leading-relaxed">
                That is why 600+ professionals have trusted them to turn a complicated,
                expensive process into a clear action plan. From CV rewrites that actually
                get past ATS, to sponsor register strategies that find real opportunities —
                this is coaching from people who have done it.
              </p>
            </div>

            {/* Horizontal rule */}
            <div className="h-px bg-white/[0.08] mb-8 max-w-prose" aria-hidden="true" />

            {/* Destination flag chips */}
            <div className="flex flex-wrap gap-2 mb-10" aria-label="Destinations covered">
              {DESTINATIONS.map(({ code, country }) => (
                <span
                  key={country}
                  className={cn(
                    'inline-flex items-center gap-1.5',
                    'px-3 py-1.5 rounded-full',
                    'border border-white/[0.12]',
                    'font-body text-xs font-medium text-cream/70',
                    'hover:border-amber/60 hover:text-cream',
                    'transition-all duration-150 cursor-default',
                  )}
                >
                  <span
                    className="rounded-sm border border-white/[0.15] bg-navy px-1.5 py-0.5 text-[0.6rem] font-semibold tracking-eyebrow text-cream/80 uppercase"
                    aria-hidden="true"
                  >
                    {code}
                  </span>
                  {country}
                </span>
              ))}
            </div>

            {/* CTA */}
            <Button href={EXTERNAL_URLS.bookCall} variant="primary">
              Book a Consultation &rarr;
            </Button>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
