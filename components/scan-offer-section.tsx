import { ArrowRight, Check, Star } from 'lucide-react'

const included = [
  'Speed analysis and mobile check',
  'Security vulnerability scan',
  'Priority fix list with cost estimates',
]

export function ScanOfferSection() {
  return (
    <section aria-labelledby="offer-heading">
      <div className="mx-auto w-full max-w-3xl px-5 py-16 sm:px-8 sm:py-24">
        <h2
          id="offer-heading"
          className="text-2xl font-bold tracking-tight text-slate-900 text-balance sm:text-4xl"
        >
          Get Your Free Website Health &amp; Security Report
        </h2>

        <ul className="mt-8 flex flex-col gap-3">
          {included.map((item) => (
            <li key={item} className="flex items-start gap-3">
              <span
                aria-hidden="true"
                className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-brand"
              >
                <Check className="size-3.5 text-slate-900" strokeWidth={3} />
              </span>
              <span className="text-lg text-slate-700">{item}</span>
            </li>
          ))}
        </ul>

        <p className="mt-8 border-l-2 border-brand pl-5 text-lg leading-relaxed text-slate-600 text-pretty">
          <span className="font-semibold text-slate-900">Why is it free?</span>{' '}
          We prove our value first. No strings attached.
        </p>

        <div className="mt-9">
          <a
            href="#scan"
            className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-lg bg-brand px-7 text-base font-semibold text-slate-900 transition-colors hover:bg-brand-strong focus-visible:ring-2 focus-visible:ring-brand-ink focus-visible:ring-offset-2 focus-visible:outline-none sm:w-auto"
          >
            Get My Free Security Scan
            <ArrowRight aria-hidden="true" className="size-4" />
          </a>
        </div>

        <div className="mt-8 flex items-center gap-3">
          <span aria-hidden="true" className="flex gap-0.5">
            {[0, 1, 2, 3, 4].map((i) => (
              <Star key={i} className="size-4 fill-brand text-brand" />
            ))}
          </span>
          <p className="text-sm text-slate-600">
            Trusted by 40+ local businesses &mdash; restaurants, clinics, and
            trades.
          </p>
        </div>
      </div>
    </section>
  )
}
