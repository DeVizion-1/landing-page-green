import { ArrowRight, Gauge, LayoutList, TrendingUp } from 'lucide-react'

const principles = [
  { icon: Gauge, label: 'Ship fast' },
  { icon: LayoutList, label: 'Clean and organized' },
  { icon: TrendingUp, label: 'Focused on revenue' },
]

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-slate-200"
    >
      {/*
        Backdrop: hairline grid fading downward. The mask stays on the fixed
        outer layer while the oversized inner layer drifts, so the fade never
        moves with it.
      */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,black,transparent_70%)]"
      >
        <div className="hairline-grid absolute -inset-24 animate-grid-drift motion-reduce:animate-none" />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28 lg:py-32">
        <p className="flex items-center gap-2.5 font-mono text-xs tracking-widest text-slate-500 uppercase">
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-brand-ink shadow-[0_0_0_3px_var(--brand-soft)]"
          />
          Free quick security scan
        </p>

        <h1
          id="hero-heading"
          className="mt-6 max-w-3xl text-4xl font-bold tracking-tight text-slate-900 text-balance sm:text-5xl lg:text-6xl"
        >
          Execute first. Refine later
          <span className="text-brand-ink">.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600 text-pretty sm:text-xl">
          We build solid foundations, fix real problems, and ship fast. Clean,
          organized, and focused on revenue.
        </p>

        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <a
            href="#contact"
            className="inline-flex h-13 items-center justify-center gap-2 rounded-lg bg-brand px-6 text-base font-semibold text-slate-900 transition-colors hover:bg-brand-strong focus-visible:ring-2 focus-visible:ring-brand-ink focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            Get Your Free Security Scan
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
          <a
            href="#services"
            className="inline-flex h-13 items-center justify-center rounded-lg border border-slate-300 bg-white px-6 text-base font-medium text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-900 focus-visible:ring-2 focus-visible:ring-brand-ink focus-visible:outline-none"
          >
            Explore Our Services
          </a>
        </div>

        <ul className="mt-14 flex flex-col gap-x-8 gap-y-3 border-t border-slate-200 pt-8 text-sm text-slate-600 sm:flex-row sm:items-center">
          {principles.map((principle) => (
            <li key={principle.label} className="flex items-center gap-2.5">
              <principle.icon
                aria-hidden="true"
                className="size-4 text-brand-ink"
              />
              {principle.label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
