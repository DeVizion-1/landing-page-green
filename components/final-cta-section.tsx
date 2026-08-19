import { ScanForm } from '@/components/scan-form'

export function FinalCtaSection() {
  return (
    <section
      id="scan"
      aria-labelledby="scan-heading"
      className="scroll-mt-8 bg-white"
    >
      <div className="mx-auto w-full max-w-2xl px-5 py-16 sm:px-8 sm:py-24">
        <div className="text-center">
          <h2
            id="scan-heading"
            className="text-2xl font-bold tracking-tight text-slate-900 text-balance sm:text-4xl"
          >
            Find Out What&rsquo;s Wrong With Your Website &mdash; Free
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-lg leading-relaxed text-slate-600 text-pretty">
            Enter your website below. We&rsquo;ll send your report within 24
            hours.
          </p>
        </div>

        <div className="mt-9">
          <ScanForm />
        </div>
      </div>
    </section>
  )
}
