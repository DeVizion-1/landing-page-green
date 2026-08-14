import { Wordmark } from '@/components/wordmark'

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
          <Wordmark className="h-5" />
          <p className="text-sm text-slate-500">
            © 2026 Devizion. All rights reserved.
          </p>
        </div>

        <nav aria-label="Legal" className="flex items-center gap-6">
          <a
            href="/terms"
            className="text-sm text-slate-500 transition-colors hover:text-slate-900"
          >
            Terms
          </a>
          <a
            href="/privacy"
            className="text-sm text-slate-500 transition-colors hover:text-slate-900"
          >
            Privacy
          </a>
        </nav>
      </div>
    </footer>
  )
}
