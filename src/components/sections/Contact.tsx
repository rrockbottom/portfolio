import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Loader2,
  Send,
} from 'lucide-react'
import { budgetOptions, serviceOptions } from '../../data/form'
import {
  contactChannels,
  getEmailHref,
  getWhatsAppHref,
} from '../../data/site'
import { cn, scrollToId } from '../../lib/utils'
import { ChannelIcon } from '../ui/ChannelIcon'
import { Reveal } from '../ui/Reveal'

interface ContactProps {
  quoteRequest: { service: string; nonce: number } | null
}

interface FormValues {
  name: string
  email: string
  phone: string
  company: string
  service: string
  budget: string
  message: string
  website: string
}

type Errors = Partial<Record<keyof FormValues, string>>
type Status = 'idle' | 'loading' | 'success' | 'manual' | 'error'

const initialValues: FormValues = {
  name: '',
  email: '',
  phone: '',
  company: '',
  service: '',
  budget: '',
  message: '',
  website: '',
}

function validate(values: FormValues): Errors {
  const errors: Errors = {}
  const digits = values.phone.replace(/[^\d]/g, '')

  if (values.name.trim().length < 2) errors.name = 'Please enter your full name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (values.phone.trim() && (digits.length < 7 || digits.length > 15)) {
    errors.phone = 'Please enter a valid phone number with country code.'
  }
  if (!values.service) errors.service = 'Please choose a service.'
  if (values.message.trim().length < 20) {
    errors.message = 'Please share a little more detail (at least 20 characters).'
  }
  if (values.message.length > 2000) {
    errors.message = 'Please keep the description under 2,000 characters.'
  }

  return errors
}

function buildSummary(values: FormValues) {
  return [
    'New project enquiry — ROCKBOTTOM',
    '',
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Phone / WhatsApp: ${values.phone.trim() || 'Not provided'}`,
    `Company / Project: ${values.company.trim() || 'Not provided'}`,
    `Service: ${values.service}`,
    `Estimated budget: ${values.budget || 'Not specified'}`,
    '',
    'Project description:',
    values.message.trim(),
  ].join('\n')
}

async function copyText(text: string) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    try {
      const area = document.createElement('textarea')
      area.value = text
      area.style.position = 'fixed'
      area.style.opacity = '0'
      document.body.appendChild(area)
      area.select()
      const copied = document.execCommand('copy')
      document.body.removeChild(area)
      return copied
    } catch {
      return false
    }
  }
}

export function Contact({ quoteRequest }: ContactProps) {
  const [values, setValues] = useState<FormValues>(initialValues)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [preparedMessage, setPreparedMessage] = useState('')
  const [copied, setCopied] = useState(false)
  const [highlightService, setHighlightService] = useState(false)
  const startedAt = useRef(Date.now())
  const statusRef = useRef<HTMLDivElement>(null)
  const copiedTimer = useRef<number | null>(null)

  useEffect(() => {
    if (!quoteRequest?.service) return
    setValues((current) => ({ ...current, service: quoteRequest.service }))
    setErrors((current) => ({ ...current, service: undefined }))
    setStatus((current) => (current === 'loading' ? current : 'idle'))
    setHighlightService(true)
    const timer = window.setTimeout(() => setHighlightService(false), 2200)
    return () => window.clearTimeout(timer)
  }, [quoteRequest])

  useEffect(() => {
    if (status === 'success' || status === 'manual') {
      window.setTimeout(() => statusRef.current?.focus(), 80)
    }
  }, [status])

  useEffect(() => {
    return () => {
      if (copiedTimer.current) window.clearTimeout(copiedTimer.current)
    }
  }, [])

  const update = (field: keyof FormValues, value: string) => {
    setValues((current) => ({ ...current, [field]: value }))
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }))
    if (status === 'error') setStatus('idle')
  }

  const handleBlur = (field: keyof FormValues) => {
    const fieldError = validate(values)[field]
    if (fieldError) setErrors((current) => ({ ...current, [field]: fieldError }))
  }

  const resetAll = () => {
    setValues(initialValues)
    setErrors({})
    setStatus('idle')
    setErrorMessage('')
    setPreparedMessage('')
    startedAt.current = Date.now()
  }

  const sendToEndpoint = async (endpoint: string) => {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        name: values.name.trim(),
        email: values.email.trim(),
        phone: values.phone.trim(),
        company: values.company.trim(),
        service: values.service,
        budget: values.budget,
        message: values.message.trim(),
        website: values.website,
        startedAt: startedAt.current,
      }),
    })

    const data = (await response.json().catch(() => null)) as
      | { ok?: boolean; success?: boolean; error?: string }
      | null

    return { response, data }
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    // Honeypot + minimum fill time: quiet, low-cost spam protection.
    if (values.website.trim()) return
    if (Date.now() - startedAt.current < 1500) {
      setStatus('error')
      setErrorMessage('That was quick — please take a moment to review your enquiry and try again.')
      return
    }

    const nextErrors = validate(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      const firstField = ['name', 'email', 'phone', 'service', 'message'].find(
        (field) => nextErrors[field as keyof FormValues],
      )
      if (firstField) document.getElementById(firstField)?.focus()
      return
    }

    const customEndpoint = (import.meta.env.VITE_FORM_ENDPOINT as string | undefined)?.trim()
    const endpoint = customEndpoint || '/api/enquiry'
    const summary = buildSummary(values)

    // In local development there is no serverless function behind /api/enquiry,
    // so skip the guaranteed 404 and go straight to the honest manual panel.
    if (!customEndpoint && import.meta.env.DEV) {
      setPreparedMessage(summary)
      setStatus('manual')
      return
    }

    setStatus('loading')
    setErrorMessage('')

    try {
      const { response, data } = await sendToEndpoint(endpoint)

      if (response.ok && data && (data.ok === true || data.success === true)) {
        setStatus('success')
        return
      }

      // A static preview has no serverless function. Be explicit instead of
      // claiming the enquiry was delivered.
      if (!customEndpoint && [404, 405, 501, 503].includes(response.status)) {
        setPreparedMessage(summary)
        setStatus('manual')
        return
      }

      setStatus('error')
      setErrorMessage(
        data?.error ||
          'We could not send your enquiry just now. Please try again, or reach us through WhatsApp or email.',
      )
    } catch {
      if (!customEndpoint) {
        setPreparedMessage(summary)
        setStatus('manual')
        return
      }
      setStatus('error')
      setErrorMessage(
        'We could not reach the form service. Please check your connection and try again.',
      )
    }
  }

  const handleCopy = async () => {
    const success = await copyText(preparedMessage)
    setCopied(success)
    if (copiedTimer.current) window.clearTimeout(copiedTimer.current)
    copiedTimer.current = window.setTimeout(() => setCopied(false), 2400)
  }

  const WhatsAppHref = getWhatsAppHref(preparedMessage || undefined)
  const emailHref = getEmailHref('Project enquiry via ROCKBOTTOM')

  return (
    <section id="contact" className="section-pad relative scroll-mt-20 overflow-hidden border-t border-white/[0.06]">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute inset-0 bg-grid opacity-30 [mask-image:radial-gradient(ellipse_at_70%_20%,black,transparent_70%)]" />
        <div className="absolute -right-32 top-0 h-[420px] w-[420px] rounded-full bg-brand/[0.07] blur-3xl" />
      </div>

      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <div className="flex items-center gap-3">
                <span className="eyebrow text-brand">(09)</span>
                <span className="h-px w-8 bg-white/15" aria-hidden="true" />
                <span className="eyebrow text-white/60">Contact</span>
              </div>

              <h2 className="mt-6 text-[clamp(2.2rem,4.4vw,3.7rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-white">
                Have an Idea?
                <br />
                <span className="text-brand">Let&apos;s Build It.</span>
              </h2>
              <p className="mt-5 max-w-md text-[15px] leading-[1.75] text-muted">
                Tell us about your project. We&apos;ll help turn your idea into a digital experience.
              </p>

              <div className="mt-8 grid gap-2.5 sm:grid-cols-2">
                {contactChannels.map((channel) => {
                  const content = (
                    <>
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-brand transition-colors group-hover:border-brand/30 group-hover:bg-brand/10">
                        <ChannelIcon name={channel.id} className="h-4 w-4" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-[11px] text-white/40">{channel.label}</span>
                        <span className="mt-0.5 block truncate text-[12.5px] text-white/75">
                          {channel.value}
                        </span>
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-white/25 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                    </>
                  )

                  const className =
                    'group flex items-center gap-3 rounded-xl border border-white/[0.08] bg-panel/40 p-3.5 text-left transition-all duration-300 hover:border-white/20 hover:bg-panel'

                  return channel.href ? (
                    <a
                      key={channel.id}
                      href={channel.href}
                      target={channel.id === 'email' ? undefined : '_blank'}
                      rel="noopener noreferrer"
                      className={className}
                      aria-label={`${channel.label}: ${channel.value}`}
                    >
                      {content}
                    </a>
                  ) : (
                    <button
                      key={channel.id}
                      type="button"
                      onClick={() => scrollToId('contact-form')}
                      className={className}
                    >
                      {content}
                    </button>
                  )
                })}
              </div>

              {!contactChannels[0].href ? (
                <p className="mt-3 text-[11px] leading-relaxed text-white/30">
                  Direct contact details are being finalised. The enquiry form below is the fastest
                  way to reach us.
                </p>
              ) : null}

              <div className="mt-9 border-t border-white/[0.08] pt-7">
                <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/35">
                  What happens next
                </p>
                <ol className="mt-4 space-y-3.5">
                  {[
                    'We read your brief and check the scope.',
                    'You receive clarifying questions and a clear quote.',
                    'We plan, design and build — with you involved throughout.',
                  ].map((step, index) => (
                    <li key={step} className="flex items-start gap-3 text-[12.5px] leading-relaxed text-white/55">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-brand/25 bg-brand/10 font-mono text-[9px] text-brand">
                        {index + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <div
              id="contact-form"
              className="scroll-mt-28 rounded-3xl border border-white/[0.09] bg-panel/60 p-5 shadow-[0_40px_100px_-50px_rgba(0,0,0,0.9)] sm:p-8"
            >
              {status === 'success' ? (
                <div
                  ref={statusRef}
                  tabIndex={-1}
                  role="status"
                  className="flex min-h-[480px] flex-col items-center justify-center px-4 py-10 text-center outline-none"
                >
                  <span className="grid h-16 w-16 place-items-center rounded-full border border-brand/30 bg-brand/10 text-brand">
                    <CheckCircle2 className="h-7 w-7" strokeWidth={1.6} aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-display text-2xl font-semibold text-white">
                    Enquiry sent.
                  </h3>
                  <p className="mt-3 max-w-sm text-[13.5px] leading-relaxed text-muted">
                    Thanks{values.name ? `, ${values.name.split(' ')[0]}` : ''}. We&apos;ve received
                    your project details and will reply to{' '}
                    <span className="text-white/80">{values.email}</span> as soon as we&apos;ve read
                    the brief.
                  </p>
                  <button
                    type="button"
                    onClick={resetAll}
                    className="mt-7 inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2.5 text-[12px] font-medium text-white/70 transition-colors hover:border-brand/40 hover:text-brand"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : status === 'manual' ? (
                <div ref={statusRef} tabIndex={-1} role="status" className="outline-none">
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-brand">
                    One last step
                  </span>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-white">
                    Your enquiry is ready.
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-muted">
                    Automatic email delivery is not connected on this build, so nothing has been
                    sent yet. Copy your enquiry and send it to us directly — you won&apos;t need to
                    retype anything.
                  </p>

                  <textarea
                    readOnly
                    value={preparedMessage}
                    rows={9}
                    aria-label="Prepared enquiry text"
                    className="field mt-5 resize-none font-mono text-[12px] leading-relaxed text-white/70"
                  />

                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="inline-flex items-center gap-2 rounded-full bg-brand px-5 py-3 text-[12px] font-semibold text-ink transition-colors hover:bg-brand-light"
                    >
                      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                      {copied ? 'Copied' : 'Copy enquiry'}
                    </button>
                    {WhatsAppHref ? (
                      <a
                        href={WhatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-[12px] font-medium text-white/75 transition-colors hover:border-brand/40 hover:text-brand"
                      >
                        Send on WhatsApp
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : null}
                    {emailHref ? (
                      <a
                        href={emailHref}
                        className="inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-3 text-[12px] font-medium text-white/75 transition-colors hover:border-brand/40 hover:text-brand"
                      >
                        Open email
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : null}
                  </div>

                  <p className="mt-5 rounded-lg border border-white/[0.06] bg-white/[0.02] p-3 text-[11px] leading-relaxed text-white/30">
                    Setup note: add your contact details in <code>src/data/site.ts</code> or connect
                    a form endpoint with <code>VITE_FORM_ENDPOINT</code> to enable automatic
                    delivery.
                  </p>

                  <button
                    type="button"
                    onClick={() => setStatus('idle')}
                    className="mt-5 text-[11.5px] text-white/40 underline decoration-white/20 underline-offset-4 transition-colors hover:text-white/70"
                  >
                    Back to the form
                  </button>
                </div>
              ) : (
                <>
                  <div className="mb-7 flex items-end justify-between gap-4 border-b border-white/[0.08] pb-5">
                    <div>
                      <p className="font-display text-lg font-medium text-white">Project enquiry</p>
                      <p className="mt-1 text-[11.5px] text-white/35">
                        A few details are enough to get started.
                      </p>
                    </div>
                    <span className="hidden font-mono text-[9px] uppercase tracking-[0.14em] text-white/25 sm:block">
                      * Required
                    </span>
                  </div>

                  <form onSubmit={handleSubmit} noValidate>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label htmlFor="name" className="field-label">
                          Full Name <span className="text-brand">*</span>
                        </label>
                        <input
                          id="name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder="Your full name"
                          value={values.name}
                          onChange={(event) => update('name', event.target.value)}
                          onBlur={() => handleBlur('name')}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'name-error' : undefined}
                          className={cn('field', errors.name && 'border-[#FF8B6A]/60')}
                          maxLength={80}
                          required
                        />
                        {errors.name ? (
                          <p id="name-error" className="field-error">
                            <AlertCircle className="h-3 w-3" /> {errors.name}
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label htmlFor="email" className="field-label">
                          Email Address <span className="text-brand">*</span>
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          inputMode="email"
                          placeholder="you@example.com"
                          value={values.email}
                          onChange={(event) => update('email', event.target.value)}
                          onBlur={() => handleBlur('email')}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'email-error' : undefined}
                          className={cn('field', errors.email && 'border-[#FF8B6A]/60')}
                          maxLength={120}
                          required
                        />
                        {errors.email ? (
                          <p id="email-error" className="field-error">
                            <AlertCircle className="h-3 w-3" /> {errors.email}
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label htmlFor="phone" className="field-label">
                          Phone / WhatsApp <span className="text-[10px] text-white/30">Optional</span>
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          autoComplete="tel"
                          inputMode="tel"
                          placeholder="+91 00000 00000"
                          value={values.phone}
                          onChange={(event) => update('phone', event.target.value)}
                          onBlur={() => handleBlur('phone')}
                          aria-invalid={Boolean(errors.phone)}
                          aria-describedby={errors.phone ? 'phone-error' : undefined}
                          className={cn('field', errors.phone && 'border-[#FF8B6A]/60')}
                          maxLength={24}
                        />
                        {errors.phone ? (
                          <p id="phone-error" className="field-error">
                            <AlertCircle className="h-3 w-3" /> {errors.phone}
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label htmlFor="company" className="field-label">
                          Company / Project <span className="text-[10px] text-white/30">Optional</span>
                        </label>
                        <input
                          id="company"
                          name="company"
                          type="text"
                          autoComplete="organization"
                          placeholder="Business or project name"
                          value={values.company}
                          onChange={(event) => update('company', event.target.value)}
                          className="field"
                          maxLength={100}
                        />
                      </div>

                      <div>
                        <label htmlFor="service" className="field-label">
                          Service Required <span className="text-brand">*</span>
                        </label>
                        <div className="relative">
                          <select
                            id="service"
                            name="service"
                            value={values.service}
                            onChange={(event) => update('service', event.target.value)}
                            onBlur={() => handleBlur('service')}
                            aria-invalid={Boolean(errors.service)}
                            aria-describedby={errors.service ? 'service-error' : undefined}
                            className={cn(
                              'field appearance-none pr-10',
                              !values.service && 'text-white/35',
                              highlightService && 'border-brand ring-2 ring-brand/20',
                              errors.service && 'border-[#FF8B6A]/60',
                            )}
                            required
                          >
                            <option value="" disabled>
                              Select a service
                            </option>
                            {serviceOptions.map((option) => (
                              <option key={option} value={option} className="bg-ink text-white">
                                {option}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35"
                            aria-hidden="true"
                          />
                        </div>
                        {errors.service ? (
                          <p id="service-error" className="field-error">
                            <AlertCircle className="h-3 w-3" /> {errors.service}
                          </p>
                        ) : null}
                      </div>

                      <div>
                        <label htmlFor="budget" className="field-label">
                          Estimated Budget <span className="text-[10px] text-white/30">Optional</span>
                        </label>
                        <div className="relative">
                          <select
                            id="budget"
                            name="budget"
                            value={values.budget}
                            onChange={(event) => update('budget', event.target.value)}
                            className={cn(
                              'field appearance-none pr-10',
                              !values.budget && 'text-white/35',
                            )}
                          >
                            <option value="">Select a range</option>
                            {budgetOptions.map((option) => (
                              <option key={option} value={option} className="bg-ink text-white">
                                {option}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-white/35"
                            aria-hidden="true"
                          />
                        </div>
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="message" className="field-label">
                          Project Description <span className="text-brand">*</span>
                        </label>
                        <textarea
                          id="message"
                          name="message"
                          rows={5}
                          placeholder="What are you building? Share your goals, pages, features or anything useful."
                          value={values.message}
                          onChange={(event) => update('message', event.target.value)}
                          onBlur={() => handleBlur('message')}
                          aria-invalid={Boolean(errors.message)}
                          aria-describedby={errors.message ? 'message-error' : undefined}
                          className={cn('field min-h-[132px] resize-y', errors.message && 'border-[#FF8B6A]/60')}
                          maxLength={2000}
                          required
                        />
                        <div className="mt-1.5 flex items-start justify-between gap-4">
                          {errors.message ? (
                            <p id="message-error" className="field-error">
                              <AlertCircle className="h-3 w-3" /> {errors.message}
                            </p>
                          ) : (
                            <span className="text-[11px] text-white/25">
                              The more detail, the more accurate the quote.
                            </span>
                          )}
                          <span className="shrink-0 font-mono text-[10px] text-white/25">
                            {values.message.length}/2000
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Honeypot — hidden from people, tempting to bots. */}
                    <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
                      <label htmlFor="website">Website</label>
                      <input
                        id="website"
                        name="website"
                        type="text"
                        tabIndex={-1}
                        autoComplete="off"
                        value={values.website}
                        onChange={(event) => update('website', event.target.value)}
                      />
                    </div>

                    {status === 'error' && errorMessage ? (
                      <div
                        role="alert"
                        className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#FF8B6A]/25 bg-[#FF8B6A]/[0.06] p-3.5 text-[12px] leading-relaxed text-[#FFB59E]"
                      >
                        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        {errorMessage}
                      </div>
                    ) : null}

                    <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
                      <button
                        type="submit"
                        disabled={status === 'loading'}
                        className="group inline-flex flex-1 items-center justify-center gap-2.5 rounded-full bg-brand px-6 py-3.5 text-[13px] font-semibold text-ink transition-all duration-300 hover:bg-brand-light disabled:pointer-events-none disabled:opacity-70"
                      >
                        {status === 'loading' ? (
                          <>
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                            Sending enquiry…
                          </>
                        ) : (
                          <>
                            <Send className="h-3.5 w-3.5" aria-hidden="true" />
                            Send Project Enquiry
                          </>
                        )}
                      </button>
                      <p className="max-w-[190px] text-[10.5px] leading-relaxed text-white/30">
                        Your details are used only to respond to this enquiry.
                      </p>
                    </div>
                  </form>
                </>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
