'use client'

import { useEffect, useState } from 'react'

/*
  Mobile-only action bar. Hidden while the form itself is on screen so it
  never covers the field the visitor is typing into.
*/
export function StickyCta() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const target = document.getElementById('scan')
    if (!target) return

    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { rootMargin: '-10% 0px 0px 0px' },
    )
    observer.observe(target)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 p-3 backdrop-blur transition-transform duration-200 ease-out motion-reduce:transition-none sm:hidden ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <a
        href="#scan"
        tabIndex={visible ? undefined : -1}
        className="inline-flex h-13 w-full items-center justify-center rounded-lg bg-brand px-6 text-base font-semibold text-slate-900 focus-visible:ring-2 focus-visible:ring-brand-ink focus-visible:ring-offset-2 focus-visible:outline-none"
      >
        Get My Free Scan
      </a>
    </div>
  )
}
