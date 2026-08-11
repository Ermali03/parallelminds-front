'use client'

import { useMemo, useState } from 'react'
import Button from '@/components/ui/Button'

type FormState = {
  name: string
  email: string
  company: string
  projectType: string
  estimatedBudget: string
  description: string
  timeline: string
  consent: boolean
}

type Errors = Partial<Record<keyof FormState, string>>

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const fieldClass =
  'w-full border-0 border-b border-line bg-transparent px-0 py-3 text-[0.9375rem] tracking-tight text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-ink'

const labelClass = 'mono-label block'

export default function ContactForm() {
  const [values, setValues] = useState<FormState>({
    name: '',
    email: '',
    company: '',
    projectType: '',
    estimatedBudget: '',
    description: '',
    timeline: '',
    consent: false
  })
  const [errors, setErrors] = useState<Errors>({})
  const [submitted, setSubmitted] = useState(false)

  const canSubmit = useMemo(() => {
    return (
      values.name.trim().length > 1 &&
      emailRegex.test(values.email.trim()) &&
      values.company.trim().length > 1 &&
      values.projectType.trim().length > 1 &&
      values.estimatedBudget.trim().length > 0 &&
      values.description.trim().length > 10 &&
      values.consent
    )
  }, [values])

  const validate = (): boolean => {
    const next: Errors = {}
    if (values.name.trim().length < 2) next.name = 'Please enter your name.'
    if (!emailRegex.test(values.email.trim())) next.email = 'Please enter a valid email.'
    if (values.company.trim().length < 2) next.company = 'Please enter your company.'
    if (values.projectType.trim().length < 2) next.projectType = 'Please select a project type.'
    if (values.estimatedBudget.trim().length < 1) next.estimatedBudget = 'Please add an estimated budget.'
    if (values.description.trim().length < 10) next.description = 'Please describe your project.'
    if (!values.consent) next.consent = 'Consent is required to submit.'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(false)
    if (!validate()) return
    setSubmitted(true)
  }

  const setField = <K extends keyof FormState>(key: K, next: FormState[K]) => {
    setValues((v) => ({ ...v, [key]: next }))
  }

  const errorFor = (key: keyof FormState) =>
    errors[key] ? (
      <p id={`${key}-error`} role="alert" className="mt-2 text-[0.75rem] text-accent-ink-ink">
        {errors[key]}
      </p>
    ) : null

  const a11y = (key: keyof FormState) => ({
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

      <div className="sm:col-span-2">
        <Button
          type="submit"
          disabled={!canSubmit}
          variant="primary"
          className="w-full sm:w-auto"
          ariaLabel="Send project inquiry"
        >
          Send Project Inquiry
        </Button>

        <p aria-live="polite" className="mt-4 text-[0.875rem] text-ink-soft">
          {submitted
            ? 'Inquiry captured. Replace this placeholder with your real submit handler when ready.'
            : ''}
        </p>
      </div>
    </form>
  )
}
