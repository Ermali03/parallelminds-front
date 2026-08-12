'use client'

import { useMemo, useState } from 'react'
import Button from '@/components/ui/Button'
import { company } from '@/config/site'
import {
  emptyContactPayload,
  isContactValid,
  validateContact,
  type ContactErrors,
  type ContactPayload
} from '@/lib/contact'

type Status = 'idle' | 'submitting' | 'success' | 'error'

const fieldClass =
  'w-full border-0 border-b border-line bg-transparent px-0 py-3 text-[0.9375rem] tracking-tight text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-ink'

const labelClass = 'mono-label block'

export default function ContactForm() {
  const [values, setValues] = useState<ContactPayload>(emptyContactPayload)
  const [website, setWebsite] = useState('')
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')

  const canSubmit = useMemo(() => isContactValid(values), [values])

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const nextErrors = validateContact(values)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setStatus('submitting')
    setMessage('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...values, website })
      })

      if (!response.ok) {
        const data = await response.json().catch(() => ({}))
        if (data.errors) setErrors(data.errors)
        setStatus('error')
        setMessage(data.error ?? 'Please check the highlighted fields and try again.')
        return
      }

      setValues(emptyContactPayload)
      setStatus('success')
      setMessage(
        `Thank you — your inquiry has been sent. One of the partners will reply within two business days. If it is urgent, email us directly at ${company.email}.`
      )
    } catch {
      setStatus('error')
      setMessage(`We could not reach the server. Please email us directly at ${company.email}.`)
    }
  }

  const setField = <K extends keyof ContactPayload>(key: K, next: ContactPayload[K]) => {
    setValues((v) => ({ ...v, [key]: next }))
  }

  const errorFor = (key: keyof ContactPayload) =>
    errors[key] ? (
      <p id={`${key}-error`} role="alert" className="mt-2 text-[0.75rem] text-danger">
        {errors[key]}
      </p>
    ) : null

  const a11y = (key: keyof ContactPayload) => ({
    'aria-invalid': errors[key] ? (true as const) : undefined,
    'aria-describedby': errors[key] ? `${key}-error` : undefined
  })

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-7 sm:grid-cols-2">
      <div>
        <label className={labelClass} htmlFor="name">
          Name
        </label>
        <input
          id="name"
          value={values.name}
          onChange={(e) => setField('name', e.target.value)}
          className={fieldClass}
          placeholder="Your name"
          autoComplete="name"
          {...a11y('name')}
        />
        {errorFor('name')}
      </div>

      <div>
        <label className={labelClass} htmlFor="email">
          Email
        </label>
        <input
          id="email"
          type="email"
          value={values.email}
          onChange={(e) => setField('email', e.target.value)}
          className={fieldClass}
          placeholder="name@company.com"
          autoComplete="email"
          inputMode="email"
          {...a11y('email')}
        />
        {errorFor('email')}
      </div>

      <div>
        <label className={labelClass} htmlFor="company">
          Company
        </label>
        <input
          id="company"
          value={values.company}
          onChange={(e) => setField('company', e.target.value)}
          className={fieldClass}
          placeholder="Company name"
          autoComplete="organization"
          {...a11y('company')}
        />
        {errorFor('company')}
      </div>

      <div>
        <label className={labelClass} htmlFor="projectType">
          Project type
        </label>
        <select
          id="projectType"
          value={values.projectType}
          onChange={(e) => setField('projectType', e.target.value)}
          className={fieldClass}
          {...a11y('projectType')}
        >
          <option value="">Select a type</option>
          <option value="Website">Website</option>
          <option value="Application">Application</option>
          <option value="AI & Automation">AI &amp; Automation</option>
          <option value="SaaS">SaaS</option>
          <option value="Design">Design</option>
          <option value="Social Media Management">Social Media Management</option>
          <option value="Integrations">Integrations</option>
        </select>
        {errorFor('projectType')}
      </div>

      <div>
        <label className={labelClass} htmlFor="estimatedBudget">
          Estimated budget
        </label>
        <input
          id="estimatedBudget"
          value={values.estimatedBudget}
          onChange={(e) => setField('estimatedBudget', e.target.value)}
          className={fieldClass}
          placeholder="e.g. $5,000 – $20,000"
          {...a11y('estimatedBudget')}
        />
        {errorFor('estimatedBudget')}
      </div>

      <div>
        <label className={labelClass} htmlFor="timeline">
          Timeline (optional)
        </label>
        <input
          id="timeline"
          value={values.timeline}
          onChange={(e) => setField('timeline', e.target.value)}
          className={fieldClass}
          placeholder="e.g. 6–8 weeks"
        />
      </div>

      <div className="sm:col-span-2">
        <label className={labelClass} htmlFor="description">
          Project description
        </label>
        <textarea
          id="description"
          value={values.description}
          onChange={(e) => setField('description', e.target.value)}
          className={`${fieldClass} min-h-[120px] resize-y`}
          placeholder="Tell us what you want to create, improve, or automate."
          {...a11y('description')}
        />
        {errorFor('description')}
      </div>

      <div className="sm:col-span-2">
        <label className="flex items-start gap-3">
          <input
            type="checkbox"
            checked={values.consent}
            onChange={(e) => setField('consent', e.target.checked)}
            className="mt-0.5 h-4 w-4 shrink-0 accent-[#03b3b1]"
            {...a11y('consent')}
          />
          <span className="text-[0.875rem] leading-relaxed text-ink-soft">
            I consent to be contacted about this project inquiry.
          </span>
        </label>
        {errorFor('consent')}
      </div>

      <div aria-hidden="true" className="hidden">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="sm:col-span-2">
        <Button
          type="submit"
          disabled={!canSubmit || status === 'submitting'}
          variant="primary"
          className="w-full sm:w-auto"
          ariaLabel="Send project inquiry"
        >
          {status === 'submitting' ? 'Sending…' : 'Send Project Inquiry'}
        </Button>

        <p
          aria-live="polite"
          className={`mt-4 text-[0.875rem] ${status === 'error' ? 'text-danger' : 'text-ink-soft'}`}
        >
          {message}
        </p>
      </div>
    </form>
  )
}
