import { Wordmark } from '@/components/wordmark'

/*
  Minimal on purpose: legal + one contact route. No nav links that could
  pull a visitor off the page before they convert.
*/
export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-white pb-20 sm:pb-0">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
          <Wordmark />
          <p className="text-sm text-slate-500">
            © {new Date().getFullYear()} Devizion. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          <a
            href="/privacy"
            className="text-sm text-slate-500 transition-colors hover:text-slate-900"
          >
            Privacy
          </a>
          <a
            href="/terms"
            className="text-sm text-slate-500 transition-colors hover:text-slate-900"
          >
            Terms
          </a>
        </div>
      </div>
    </footer>
  )
}
