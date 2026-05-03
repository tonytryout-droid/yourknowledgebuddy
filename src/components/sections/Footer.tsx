import { EXTERNAL_URLS } from '@/lib/constants'

function YouTubeIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1C24 15.9 24 12 24 12s0-3.9-.5-5.8zM9.7 15.5V8.5l6.3 3.5-6.3 3.5z" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  )
}

const serviceLinks = [
  { label: '15-Min Call (GBP 25)',       href: EXTERNAL_URLS.service15min },
  { label: '30-Min Strategy (GBP 45)',   href: EXTERNAL_URLS.service30min },
  { label: 'Full Consultation (GBP 75)', href: EXTERNAL_URLS.service45min },
  { label: 'Written Q&A (GBP 15)',       href: EXTERNAL_URLS.serviceQuestion },
]

const destinationLinks = [
  { label: 'United Kingdom', href: '/countries/uk' },
  { label: 'Canada',         href: '/#services' },
  { label: 'Australia',      href: '/#services' },
  { label: 'Ireland',        href: '/#services' },
  { label: 'New Zealand',    href: '/#services' },
]

const resourceLinks = [
  { label: 'Watch on YouTube', href: EXTERNAL_URLS.youtube },
  { label: 'Blog',             href: '/#blog' },
  { label: 'Success Stories',  href: '/#stories' },
  { label: 'Book a Call',      href: EXTERNAL_URLS.bookCall },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy2 border-t border-white/[0.08]">
      {/* Top grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">

          {/* Col 1 — Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <a
              href="/"
              className="font-display text-[1.1rem] font-semibold tracking-tight text-cream hover:text-cream/90 transition-colors"
            >
              Your<span className="text-amber">Knowledge</span>Buddy
            </a>
            <p className="mt-3 font-body text-sm text-muted leading-relaxed max-w-xs">
              Immigration &amp; career coaching for international professionals navigating
              UK, Canada, and Australian visa routes.
            </p>
            {/* Social links */}
            <div className="mt-5 flex items-center gap-3">
              <a
                href={EXTERNAL_URLS.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Watch on YouTube"
                className="flex items-center justify-center w-9 h-9 rounded-full border border-white/[0.12] bg-white/[0.05] text-muted hover:bg-amber/10 hover:text-amber hover:border-amber/40 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber"
              >
                <YouTubeIcon />
              </a>
              <a
                href={EXTERNAL_URLS.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow on Instagram"
                className="flex items-center justify-center w-9 h-9 rounded-full border border-white/[0.12] bg-white/[0.05] text-muted hover:bg-amber/10 hover:text-amber hover:border-amber/40 transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber"
              >
                <InstagramIcon />
              </a>
            </div>
          </div>

          {/* Col 2 — Services */}
          <div>
            <h3 className="font-body text-[0.72rem] font-semibold uppercase tracking-eyebrow text-amber mb-4">
              Services
            </h3>
            <ul className="flex flex-col gap-2.5 list-none">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-body text-sm text-muted hover:text-cream transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Destinations */}
          <div>
            <h3 className="font-body text-[0.72rem] font-semibold uppercase tracking-eyebrow text-amber mb-4">
              Destinations
            </h3>
            <ul className="flex flex-col gap-2.5 list-none">
              {destinationLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-body text-sm text-muted hover:text-cream transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Resources */}
          <div>
            <h3 className="font-body text-[0.72rem] font-semibold uppercase tracking-eyebrow text-amber mb-4">
              Resources
            </h3>
            <ul className="flex flex-col gap-2.5 list-none">
              {resourceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    {...(link.href.startsWith('http')
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                    className="font-body text-sm text-muted hover:text-cream transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/[0.08]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="font-body text-xs text-muted">
            &copy; {year} Your Knowledge Buddy. All rights reserved.
          </p>
          <p className="font-body text-xs text-muted/60 max-w-xs sm:text-right">
            General guidance only &mdash; not legal or immigration advice. Always consult a qualified OISC-regulated adviser for your specific situation.
          </p>
        </div>
      </div>
    </footer>
  )
}
