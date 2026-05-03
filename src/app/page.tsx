import { Nav } from '@/components/sections/Nav'
import { Hero } from '@/components/sections/Hero'
import { TrustBar } from '@/components/sections/TrustBar'
import { Process } from '@/components/sections/Process'
import { Services } from '@/components/sections/Services'
import { Testimonials } from '@/components/sections/Testimonials'
import { Videos } from '@/components/sections/Videos'
import { Blog } from '@/components/sections/Blog'
import { LeadMagnet } from '@/components/sections/LeadMagnet'
import { About } from '@/components/sections/About'
import { PreFooterCTA } from '@/components/sections/PreFooterCTA'
import { Footer } from '@/components/sections/Footer'

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <TrustBar />
        <Process />
        <Services />
        <Testimonials />
        <Videos />
        <Blog />
        <LeadMagnet />
        <About />
        <PreFooterCTA />
      </main>
      <Footer />
    </>
  )
}
