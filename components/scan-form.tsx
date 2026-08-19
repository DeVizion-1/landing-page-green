'use client'

import { ArrowLeft, ArrowRight, CircleCheckBig, Lock } from 'lucide-react'
import { useRef, useState } from 'react'

/*
  Three steps instead of one form. Each screen asks for one thing, so the
  first commitment is a single field the visitor already knows by heart.
*/
const steps = [
  {
    key: 'website',
    label: 'Your website',
    question: "What's your website address?",
    placeholder: 'yourcompany.com',
    type: 'url',
    inputMode: 'url' as const,
    autoComplete: 'url',
    cta: 'Continue',
  },
  {
    key: 'email',
    label: 'Your email',
    question: 'Where should we send the report?',
    placeholder: 'you@yourcompany.com',
    type: 'email',
    inputMode: 'email' as const,
    autoComplete: 'email',
    cta: 'Continue',
  },
  {
    key: 'name',
    label: 'Your name',
    question: "What's your name?",
    placeholder: 'Jane Doe',
    type: 'text',
    inputMode: 'text' as const,
    autoComplete: 'name',
    cta: 'Send My Free Report',
  },
] as const

type FieldKey = (typeof steps)[number]['key']

const DOMAIN = /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i
const EMAIL = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i

function validate(key: FieldKey, raw: string) {
  const value = raw.trim()
  if (key === 'website') {
    if (!value) return 'Please enter your website address.'
    if (!DOMAIN.test(value)) return "That doesn't look like a website address."
  }
  if (key === 'email') {
    if (!value) return 'Please enter your email address.'
    if (!EMAIL.test(value)) return 'Please enter a valid email address.'
  }
  if (key === 'name') {
    if (!value) return 'Please enter your name.'
  }
  return ''
}

const normalizeUrl = (value: string) => {
  const trimmed = value.trim()
  return /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`
}

export function ScanForm() {
  const [step, setStep] = useState(0)
  const [values, setValues] = useState({ website: '', email: '', name: '' })
  const [error, setError] = useState('')
  const [submitError, setSubmitError] = useState('')
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)

  const current = steps[step]
  const value = values[current.key]

  function update(next: string) {
    setValues((prev) => ({ ...prev, [current.key]: next }))
    if (error) setError('')
  }

  async function submit(finalValues: typeof values) {
    setLoading(true)
    setSubmitError('')
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: finalValues.name.trim(),
          email: finalValues.email.trim(),
          website: normalizeUrl(finalValues.website),
          message: 'Free security scan request (multi-step form).',
        }),
      })
      let payload: { error?: string } | null = null
      try {
        payload = await res.json()
      } catch {
        payload = null
      }
      if (!res.ok) {
        setSubmitError(
          payload?.error?.trim() ||
            'Something went wrong. Please try again or email us directly.',
        )
        return
      }
      setDone(true)
    } catch {
      setSubmitError(
        'Could not reach the server. Check your connection or email us directly.',
      )
    } finally {
      setLoading(false)
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const message = validate(current.key, value)
    if (message) {
      setError(message)
      inputRef.current?.focus()
      return
    }

    const cleaned = { ...values, [current.key]: value.trim() }
    setValues(cleaned)

    if (step < steps.length - 1) {
      setStep(step + 1)
      // Focus lands on the next question so keyboard flow never breaks.
      requestAnimationFrame(() => inputRef.current?.focus())
      return
    }
    void submit(cleaned)
  }

  function back() {
    setError('')
    setSubmitError('')
    setStep((prev) => Math.max(0, prev - 1))
  }

  if (done) {
    return (
      <div
        role="status"
        className="flex flex-col items-center gap-3 rounded-xl border border-slate-200 bg-white p-8 text-center sm:p-12"
      >
        <CircleCheckBig aria-hidden="true" className="size-9 text-brand-ink" />
        <p className="text-xl font-semibold text-slate-900">
          Got it, {values.name.split(' ')[0]}.
        </p>
        <p className="max-w-sm leading-relaxed text-slate-600 text-pretty">
          Your report is on its way to{' '}
          <span className="font-medium text-slate-900">{values.email}</span>{' '}
          within 24 hours. Check your inbox &mdash; we&rsquo;ve already sent a
          confirmation.
        </p>
      </div>
    )
  }

  const progress = ((step + 1) / steps.length) * 100

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
      <div className="flex items-center justify-between gap-4">
        <p className="font-mono text-xs tracking-wide text-slate-500 uppercase">
          Step {step + 1} of {steps.length}
        </p>
        {step > 0 && (
          <button
            type="button"
            onClick={back}
            className="inline-flex items-center gap-1.5 rounded text-sm text-slate-500 transition-colors hover:text-slate-900 focus-visible:ring-2 focus-visible:ring-brand-ink focus-visible:outline-none"
          >
            <ArrowLeft aria-hidden="true" className="size-3.5" />
            Back
          </button>
        )}
      </div>

      <div
        role="progressbar"
        aria-valuenow={step + 1}
        aria-valuemin={1}
        aria-valuemax={steps.length}
        aria-label={`Step ${step + 1} of ${steps.length}: ${current.label}`}
        className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-200"
      >
        <div
          className="h-full rounded-full bg-brand transition-[width] duration-300 ease-out motion-reduce:transition-none"
          style={{ width: `${progress}%` }}
        />
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-7">
        <label
          htmlFor={`scan-${current.key}`}
          className="block text-lg font-semibold text-slate-900"
        >
          {current.question}
        </label>

        <input
          ref={inputRef}
          key={current.key}
          id={`scan-${current.key}`}
          name={current.key}
          type={current.type}
          inputMode={current.inputMode}
          autoComplete={current.autoComplete}
          value={value}
          onChange={(event) => update(event.target.value)}
          onBlur={() => value && setError(validate(current.key, value))}
          placeholder={current.placeholder}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `scan-${current.key}-error` : undefined}
          className="mt-3 h-14 w-full rounded-lg border border-slate-300 bg-white px-4 text-base text-slate-900 transition-colors placeholder:text-slate-400 focus:border-brand-ink focus:ring-2 focus:ring-brand-ink/25 focus:outline-none aria-invalid:border-red-500"
        />

        <p
          id={`scan-${current.key}-error`}
          role="alert"
          className="mt-2 min-h-5 text-sm text-red-600"
        >
          {error}
        </p>

        <button
          type="submit"
          disabled={loading}
          className="mt-2 inline-flex h-14 w-full items-center justify-center gap-2 rounded-lg bg-brand px-7 text-base font-semibold text-slate-900 transition-colors hover:bg-brand-strong focus-visible:ring-2 focus-visible:ring-brand-ink focus-visible:ring-offset-2 focus-visible:outline-none disabled:opacity-60"
        >
          {loading ? 'Sending…' : current.cta}
          {!loading && <ArrowRight aria-hidden="true" className="size-4" />}
        </button>

        {submitError && (
          <p role="alert" className="mt-3 text-center text-sm text-red-600">
            {submitError}
          </p>
        )}

        <p className="mt-4 flex items-center justify-center gap-2 text-xs text-slate-500">
          <Lock aria-hidden="true" className="size-3.5" />
          We never share your information. Unsubscribe anytime.
        </p>
      </form>
    </div>
  )
}
