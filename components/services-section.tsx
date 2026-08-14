import { CirclePlus, ShieldAlert, Smartphone, Stethoscope } from 'lucide-react'

import { Card, CardContent } from '@/components/ui/card'

const services = [
  {
    icon: ShieldAlert,
    title: 'Security Audits',
    description:
      'Our competitive advantage. We identify critical vulnerabilities before they become expensive liabilities.',
  },
  {
    icon: Stethoscope,
    title: 'Website Health Fix-Ups',
    description:
      'Comprehensive optimizations for speed, mobile responsiveness, broken links, and SEO standing.',
  },
  {
    icon: CirclePlus,
    title: 'Feature Additions',
    description:
      'Custom forms, chat integrations, and advanced functionality built entirely lean.',
  },
  {
    icon: Smartphone,
    title: 'Mobile App MVP',
    description:
      'Lean, fast-to-market mobile builds designed to test your core assumptions quickly.',
  },
]

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-16"
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="max-w-2xl">
          <h2
            id="services-heading"
            className="text-3xl font-bold tracking-tight text-slate-900 text-balance sm:text-4xl"
          >
            Our Service Offerings
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-slate-600 text-pretty">
            We fix real problems small businesses are already paying for.
            Scoped, priced, and delivered fast.
          </p>
        </div>

        <ul className="mt-12 grid grid-cols-1 gap-4 sm:mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <li key={service.title}>
              <Card className="h-full rounded-xl border border-slate-200 bg-white ring-0 transition-colors hover:border-brand [--card-spacing:--spacing(6)]">
                <CardContent>
                  <span className="inline-flex size-11 items-center justify-center rounded-lg bg-brand-soft">
                    <service.icon
                      aria-hidden="true"
                      className="size-5 text-brand-ink"
                    />
                  </span>
                  <h3 className="mt-6 text-base font-semibold text-slate-900">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {service.description}
                  </p>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
