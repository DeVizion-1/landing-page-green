'use client'

import { CircleCheckBig, Lock } from 'lucide-react'
import { useState } from 'react'

import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

const fieldClass =
  'h-12 rounded-lg border-slate-300 bg-white px-3.5 text-base text-slate-900 placeholder:text-slate-400 focus-visible:border-brand-ink focus-visible:ring-brand-ink/25'

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setError('')
    const form = e.currentTarget
    const data = {
      name: (form.elements.namedItem('name') as HTMLInputElement).value,
      website: (form.elements.namedItem('website') as HTMLInputElement).value,
      email: (form.elements.namedItem('email') as HTMLInputElement).value,
      message: (form.elements.namedItem('message') as HTMLTextAreaElement).value,
    }
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      let payload: { error?: string; ok?: boolean } | null = null
      try {
        payload = await res.json()
      } catch {
        payload = null
      }
      if (!res.ok) {
        const apiError = payload?.error?.trim()
        setError(
          apiError ||
            'Something went wrong. Please try again or email us directly.',
        )
        return
      }
      setSubmitted(true)
    } catch {
      setError(
        'Could not reach the server. Check your connection or email us directly.',
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="scroll-mt-16 bg-slate-50"
    >
      <div className="mx-auto w-full max-w-2xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="text-center">
          <h2
            id="contact-heading"
            className="text-3xl font-bold tracking-tight text-slate-900 text-balance sm:text-4xl"
          >
            Contact Us / Claim Your Free Scan
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-slate-600 text-pretty">
            The handshake that delivers immediate value. Let&apos;s find your
            vulnerabilities today. Reach out to our team.
          </p>
        </div>

        <Card className="mt-10 rounded-xl border border-slate-200 bg-white ring-0 [--card-spacing:--spacing(6)] sm:[--card-spacing:--spacing(8)]">
          <CardContent>
            {submitted ? (
              <div
                role="status"
                className="flex flex-col items-center gap-3 py-10 text-center"
              >
                <CircleCheckBig
                  aria-hidden="true"
                  className="size-8 text-brand-ink"
                />
                <p className="text-lg font-semibold text-slate-900">
                  Request received.
                </p>
                <p className="max-w-sm text-sm leading-relaxed text-slate-600">
                  We&apos;ll review your site and send your scan findings within
                  one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                  <Label htmlFor="name" className="text-slate-700">
                    Name
                  </Label>
                  <Input
                    id="name"
                    name="name"
                    autoComplete="name"
                    required
                    placeholder="Jane Doe"
                    className={fieldClass}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="website" className="text-slate-700">
                    Website URL
                  </Label>
                  <Input
                    id="website"
                    name="website"
                    type="url"
                    inputMode="url"
                    autoComplete="url"
                    required
                    placeholder="https://yourcompany.com"
                    className={fieldClass}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <Label htmlFor="email" className="text-slate-700">
                    Email Address
                  </Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    inputMode="email"
                    autoComplete="email"
                    required
                    placeholder="jane@yourcompany.com"
                    className={fieldClass}
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <Label
                    htmlFor="message"
                    className="justify-between text-slate-700"
                  >
                    Message
                    <span className="text-xs font-normal text-slate-400">
                      Optional
                    </span>
                  </Label>
                  <Textarea
                    id="message"
                    name="message"
                    rows={4}
                    placeholder="Anything specific you want us to look at?"
                    className="min-h-28 resize-none rounded-lg border-slate-300 bg-white px-3.5 py-3 text-base text-slate-900 placeholder:text-slate-400 focus-visible:border-brand-ink focus-visible:ring-brand-ink/25"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex h-13 w-full items-center justify-center rounded-lg bg-brand px-6 text-base font-semibold text-slate-900 transition-colors hover:bg-brand-strong focus-visible:ring-2 focus-visible:ring-brand-ink focus-visible:ring-offset-2 focus-visible:outline-none disabled:opacity-60"
                >
                  {loading ? 'Sending…' : 'Send Message & Start Scan'}
                </button>

                {error && (
                  <p className="text-center text-sm text-red-500">{error}</p>
                )}

                <p className="flex items-center justify-center gap-2 text-xs text-slate-500">
                  <Lock aria-hidden="true" className="size-3.5" />
                  No sales pitch. Your details stay with our team.
                </p>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
