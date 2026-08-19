import { FinalCtaSection } from '@/components/final-cta-section'
import { HeroSection } from '@/components/hero-section'
import { HowItWorksSection } from '@/components/how-it-works-section'
import { ProblemSection } from '@/components/problem-section'
import { ScanOfferSection } from '@/components/scan-offer-section'
import { ServicesSection } from '@/components/services-section'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { StickyCta } from '@/components/sticky-cta'
import { TrustSection } from '@/components/trust-section'

export default function Page() {
  return (
    <div id="top" className="min-h-dvh">
      <SiteHeader />
      <main>
        <HeroSection />
        <ProblemSection />
        <ScanOfferSection />
        <HowItWorksSection />
        <ServicesSection />
        <TrustSection />
        <FinalCtaSection />
      </main>
      <SiteFooter />
      <StickyCta />
    </div>
  )
}
