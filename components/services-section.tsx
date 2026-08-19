import {
  LayoutTemplate,
  Gauge,
  PlusSquare,
  ShieldCheck,
  Smartphone,
} from 'lucide-react'

/*
  Security leads: it is the differentiator and it matches the scan the
  visitor just asked for. Prices are anchors, not quotes.
*/
const services = [
  {
    icon: ShieldCheck,
    title: 'Security Audits',
    description: 'Find the holes before someone else does.',
    price: '$299',
    lead: true,
  },
  {
    icon: Gauge,
    title: 'Website Health Fix-Ups',
    description: 'Faster loading, clean phone view, no dead links.',
    price: '$349',
  },
  {
    icon: LayoutTemplate,
    title: 'Refresh & Redesign',
    description: 'Same business. A site that looks current.',
    price: '$899',
  },
  {
    icon: PlusSquare,
    title: 'Feature Additions',
    description: 'Booking forms, chat, whatever you need next.',
    price: '$249',
  },
  {
    icon: Smartphone,
    title: 'Mobile App MVP',
    description: 'Get your app idea in front of customers.',
    price: '$2,500',
  },
]

export function ServicesSection() {
  return (
    <section aria-labelledby="services-heading">
      <div className="mx-auto w-full max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <h2
          id="services-heading"
          className="max-w-2xl text-2xl font-bold tracking-tight text-slate-900 text-balance sm:text-4xl"
        >
          Common Issues We Find &mdash; And Fix
        </h2>

        <ul className="mt-10 grid gap-4 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <li
              key={service.title}
              className={
                service.lead
                  ? 'rounded-xl border-2 border-brand bg-white p-6'
                  : 'rounded-xl border border-slate-200 bg-white p-6'
              }
            >
              <div className="flex items-start justify-between gap-4">
                <span
                  aria-hidden="true"
                  className="inline-flex size-11 items-center justify-center rounded-lg bg-brand-soft"
                >
                  <service.icon className="size-5 text-brand-ink" />
                </span>
                <span className="text-right">
                  <span className="block text-xs text-slate-500">from</span>
                  <span className="block font-semibold text-slate-900">
                    {service.price}
                  </span>
                </span>
              </div>

              <h3 className="mt-5 text-base font-semibold text-slate-900">
                {service.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                {service.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
