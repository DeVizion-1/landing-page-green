import { AdvantageSection } from '@/components/advantage-section'
import { ContactSection } from '@/components/contact-section'
import { HeroSection } from '@/components/hero-section'
import { ServicesSection } from '@/components/services-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'

export default function Page() {
  return (
    <div id="top" className="min-h-dvh">
      <SiteHeader />
      <main>
        <HeroSection />
        <ServicesSection />
        <AdvantageSection />
        <ContactSection />
      </main>
      <SiteFooter />
    </div>
  )
}
