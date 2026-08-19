const problems = [
  {
    stat: '53%',
    headline: 'Your website loads in 6+ seconds',
    detail: 'More than half of visitors leave before it even opens.',
  },
  {
    stat: '60%',
    headline: 'It looks broken on phones',
    detail: 'That is where most of your customers find you first.',
  },
  {
    stat: '0',
    headline: 'You have security gaps',
    detail: 'And you will not know about them until it is too late.',
  },
]

export function ProblemSection() {
  return (
    <section
      aria-labelledby="problem-heading"
      className="border-y border-slate-200 bg-slate-50"
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <h2
          id="problem-heading"
          className="max-w-2xl text-2xl font-bold tracking-tight text-slate-900 text-balance sm:text-4xl"
        >
          Most Small Business Websites Are Quietly Losing Money
        </h2>

        <ul className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-3 sm:gap-5">
          {problems.map((problem) => (
            <li
              key={problem.headline}
              className="rounded-xl border border-slate-200 bg-white p-6"
            >
              <p className="font-mono text-2xl font-medium text-brand-ink">
                {problem.stat}
              </p>
              <h3 className="mt-4 text-base font-semibold text-slate-900">
                {problem.headline}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {problem.detail}
              </p>
            </li>
          ))}
        </ul>

        <p className="mt-10 text-lg font-medium text-slate-900 text-pretty sm:mt-14 sm:text-xl">
          You built your business with care. Your website should reflect that.
        </p>
      </div>
    </section>
  )
}
