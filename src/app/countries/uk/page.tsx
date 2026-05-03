import type { Metadata } from 'next'
import { Nav } from '@/components/sections/Nav'
import { Footer } from '@/components/sections/Footer'
import { UKHero } from '@/components/sections/countries/uk/UKHero'
import { UKVisaRoutes } from '@/components/sections/countries/uk/UKVisaRoutes'
import { UKIndustries } from '@/components/sections/countries/uk/UKIndustries'
import { UKSuccessStory } from '@/components/sections/countries/uk/UKSuccessStory'
import { UKResources } from '@/components/sections/countries/uk/UKResources'
import { UKPreFooterCTA } from '@/components/sections/countries/uk/UKPreFooterCTA'

export const metadata: Metadata = {
  title: 'Working in the UK — Skilled Worker Visa Guide 2026',
  description:
    'Your complete guide to landing a sponsored job in the UK. Skilled Worker visa requirements, sponsor register strategy, top industries hiring internationally, and how to get expert help.',
  alternates: {
    canonical: 'https://www.yourknowledgebuddy.com/countries/uk',
  },
}

export default function UKCountryPage() {
  return (
    <>
      <Nav />
      <main>
        <UKHero />
        <UKVisaRoutes />
        <UKIndustries />
        <UKSuccessStory />
        <UKResources />
        <UKPreFooterCTA />
      </main>
      <Footer />
    </>
  )
}
