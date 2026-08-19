import { Clock, ShieldCheck, Unlock } from 'lucide-react'

const badges = [
  {
    icon: Unlock,
    title: 'No Lock-In',
    detail: "Fix what you want. Ignore what you don't.",
  },
  {
    icon: Clock,
    title: 'Fast Turnaround',
    detail: 'Most fixes delivered in 48 hours.',
  },
  {
    icon: ShieldCheck,
    title: 'Security-First',
    detail: "We don't just make it pretty. We make it safe.",
  },
]

export function TrustSection() {
  return (
    <section
      aria-labelledby="trust-heading"
      className="border-y border-slate-200 bg-slate-50"
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <h2
          id="trust-heading"
          className="text-2xl font-bold tracking-tight text-slate-900 text-balance sm:text-4xl"
        >
          Why Business Owners Say Yes
        </h2>

        <ul className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-3 sm:gap-5">
          {badges.map((badge) => (
            <li
              key={badge.title}
              className="rounded-xl border border-slate-200 bg-white p-6"
            >
              <span
                aria-hidden="true"
                className="inline-flex size-11 items-center justify-center rounded-lg bg-brand-soft"
              >
                <badge.icon className="size-5 text-brand-ink" />
              </span>
              <h3 className="mt-5 text-base font-semibold text-slate-900">
                {badge.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {badge.detail}
              </p>
            </li>
          ))}
        </ul>

        <figure className="mt-10 rounded-xl border border-slate-200 bg-white p-6 sm:mt-12 sm:p-8">
          <blockquote className="text-lg leading-relaxed text-slate-700 text-pretty">
            &ldquo;Bella&rsquo;s Kitchen thought their site was fine. The scan
            found 3 security gaps and a 7-second load time. They fixed
            everything in 3 days.&rdquo;
          </blockquote>
          <figcaption className="mt-4 text-sm text-slate-500">
            Maria R., Bella&rsquo;s Kitchen
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
