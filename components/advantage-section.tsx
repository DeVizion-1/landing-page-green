import { Fingerprint, Magnet, ShieldCheck } from 'lucide-react'

const reasons = [
  {
    icon: Fingerprint,
    title: 'Instant Differentiation',
    description:
      'Separating from standard web shops on day one, with proof instead of promises.',
  },
  {
    icon: ShieldCheck,
    title: 'Trust Builder',
    description:
      'Providing tangible, urgent value to business owners before an invoice ever appears.',
  },
  {
    icon: Magnet,
    title: 'The Ultimate Lead Magnet',
    description:
      'The security audit serves as the proposal, so the findings do the selling.',
  },
]

export function AdvantageSection() {
  return (
    <section
      id="advantage"
      aria-labelledby="advantage-heading"
      className="scroll-mt-16 border-y border-slate-200 bg-slate-50"
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,20rem)_minmax(0,1fr)] lg:gap-20">
          <div>
            <p className="font-mono text-xs tracking-widest text-brand-ink uppercase">
              The advantage
            </p>
            <h2
              id="advantage-heading"
              className="mt-4 text-3xl font-bold tracking-tight text-slate-900 text-balance sm:text-4xl"
            >
              Why We Lead with Security
            </h2>
          </div>

          <ol className="flex flex-col">
            {reasons.map((reason) => (
              <li
                key={reason.title}
                className="flex gap-5 border-t border-slate-200 py-7 first:border-t-0 first:pt-0 last:pb-0"
              >
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-white">
                  <reason.icon
                    aria-hidden="true"
                    className="size-5 text-brand-ink"
                  />
                </span>
                <div className="min-w-0">
                  <h3 className="text-base font-semibold text-slate-900">
                    {reason.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-slate-600 text-pretty">
                    {reason.description}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
