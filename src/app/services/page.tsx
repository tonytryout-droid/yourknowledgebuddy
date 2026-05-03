import type { Metadata } from 'next'
import { Nav } from '@/components/sections/Nav'
import { Footer } from '@/components/sections/Footer'
import { ServicesHero } from '@/components/sections/services/ServicesHero'
import { ServiceStreams } from '@/components/sections/services/ServiceStreams'
import { ConsultationTiers } from '@/components/sections/services/ConsultationTiers'
import { SessionProcess } from '@/components/sections/services/SessionProcess'
import { ServicesFAQ } from '@/components/sections/services/ServicesFAQ'
import { ServicesPreFooterCTA } from '@/components/sections/services/ServicesPreFooterCTA'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Premium immigration and career consulting. 1-on-1 sessions with Sarika & Adi — visa route mapping, CV rewrites, job search strategy, and interview coaching for UK, Canada, and Australia.',
  alternates: {
    canonical: 'https://www.yourknowledgebuddy.com/services',
  },
}

export default function ServicesPage() {
  return (
    <>
      <Nav />
      <main>
        <ServicesHero />
        <ServiceStreams />
        <ConsultationTiers />
        <SessionProcess />
        <ServicesFAQ />
        <ServicesPreFooterCTA />
      </main>
      <Footer />
    </>
  )
}
