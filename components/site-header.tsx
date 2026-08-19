import { Wordmark } from '@/components/wordmark'

/*
  Logo only. Nav links are deliberately absent: the page has a single
  conversion goal, so every competing link is removed.
*/
export function SiteHeader() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center px-5 sm:px-8">
        <Wordmark priority />
      </div>
    </header>
  )
}
