import { FileCheck, Radar, TextCursorInput } from 'lucide-react'

const steps = [
  {
    icon: TextCursorInput,
    title: 'Enter your website address',
    detail: 'One field. Nothing to install and nothing to download.',
    time: '15 seconds',
  },
  {
    icon: Radar,
    title: 'We run the scan',
    detail: 'We check your speed, your phone view, and your security gaps.',
    time: 'Within 24 hours',
  },
  {
    icon: FileCheck,
    title: 'Get your report and fix options',
    detail: 'A 1-page report that is yours to keep. Book a call only if you want help.',
    time: 'Yours to keep',
  },
]

export function HowItWorksSection() {
  return (
    <section
      aria-labelledby="how-heading"
      className="border-y border-slate-200 bg-slate-50"
    >
      <div className="mx-auto w-full max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
        <h2
          id="how-heading"
          className="text-2xl font-bold tracking-tight text-slate-900 text-balance sm:text-4xl"
        >
          Three Steps. Nothing to Install.
        </h2>

        <ol className="mt-10 flex flex-col gap-4 sm:mt-14">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 sm:gap-5 sm:p-6"
            >
              <span
                aria-hidden="true"
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand-soft"
              >
                <step.icon className="size-5 text-brand-ink" />
              </span>

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-base font-semibold text-slate-900">
                    <span className="text-slate-400">{index + 1}.</span>{' '}
                    {step.title}
                  </h3>
                  <span className="font-mono text-xs tracking-wide text-brand-ink uppercase">
                    {step.time}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  {step.detail}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
