import { ArrowRight } from 'lucide-react'

import { ScanIllustration } from '@/components/scan-illustration'

export function HeroSection() {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,black,transparent_65%)]"
      >
        <div className="hairline-grid absolute -inset-24 animate-grid-drift motion-reduce:animate-none" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-5 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-24">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-16">
          {/*
            Headline, subhead and button share one left edge so the eye drops
            straight from the promise onto the action.
          */}
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.24em] text-slate-400 uppercase">
              <span aria-hidden="true" className="mr-2 text-brand-ink">
                ●
              </span>
              Free quick security scan
            </p>
            <h1
              id="hero-heading"
              className="mt-4 max-w-2xl text-[2rem] leading-[1.1] font-bold tracking-tight text-slate-900 text-balance sm:text-5xl lg:text-[4.15rem]"
            >
              Execute first. Refine later
              <span className="text-brand-ink">.</span>
            </h1>

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600 text-pretty sm:text-xl">
              We build solid foundations, fix real problems, and ship fast.
              Clean, organized, and focused on revenue.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#scan"
                className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-lg bg-brand px-7 text-base font-semibold text-slate-900 transition-colors hover:bg-brand-strong focus-visible:ring-2 focus-visible:ring-brand-ink focus-visible:ring-offset-2 focus-visible:outline-none sm:w-auto"
              >
                Get Your Free Security Scan
                <ArrowRight aria-hidden="true" className="size-4" />
              </a>
              <a
                href="#services-heading"
                className="inline-flex h-14 w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-7 text-base font-semibold text-slate-600 transition-colors hover:border-slate-400 hover:text-slate-900 focus-visible:ring-2 focus-visible:ring-brand-ink focus-visible:ring-offset-2 focus-visible:outline-none sm:w-auto"
              >
                Explore Our Services
              </a>
            </div>
            <p className="mt-3 text-sm text-slate-500">
              Takes 30 seconds. No spam. No sales pitch.
            </p>
          </div>

          <ScanIllustration className="h-auto w-full max-w-md justify-self-center lg:max-w-none" />
        </div>
      </div>
    </section>
  )
}
