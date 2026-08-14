import { Wordmark } from '@/components/wordmark'

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Advantage', href: '#advantage' },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          aria-label="Devizion — home"
          className="rounded-md focus-visible:ring-2 focus-visible:ring-brand-ink focus-visible:outline-none"
        >
          <Wordmark priority />
        </a>

        <div className="flex items-center gap-1 sm:gap-2">
          <nav aria-label="Primary" className="hidden items-center sm:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="rounded-md px-3 py-2 text-sm font-medium text-slate-600 transition-colors hover:text-slate-900 focus-visible:ring-2 focus-visible:ring-brand-ink focus-visible:outline-none"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#contact"
            className="inline-flex h-9 items-center rounded-lg border border-slate-300 px-4 text-sm font-medium text-slate-700 transition-colors hover:border-brand hover:text-slate-900 focus-visible:ring-2 focus-visible:ring-brand-ink focus-visible:outline-none"
          >
            Contact Us
          </a>
        </div>
      </div>
    </header>
  )
}
