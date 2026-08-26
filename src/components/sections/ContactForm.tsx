'use client'

import { useMemo, useState } from 'react'
import Button from '@/components/ui/Button'
import type { UiStrings } from '@/i18n/content/types'
import {
  emptyContactPayload,
  invalidFields,
  isContactValid,
  type ContactErrors,
  type ContactField,
  type ContactPayload
} from '@/lib/contact'

type Status = 'idle' | 'submitting' | 'success' | 'error'
type Dict = UiStrings['contactForm']

const fieldClass =
  'w-full border-0 border-b border-line bg-transparent px-0 py-3 text-[0.9375rem] tracking-tight text-ink outline-none transition-colors placeholder:text-ink-faint focus:border-ink'

const labelClass = 'mono-label block'

/** Turns failing field keys into localized messages from the dictionary. */
function errorsFromFields(fields: ContactField[], dict: Dict): ContactErrors {
  const errors: ContactErrors = {}
  for (const field of fields) {
    if (field in dict.errors) {
      errors[field] = dict.errors[field as keyof Dict['errors']]
    }
  }
  return errors
}

export default function ContactForm({ dict, email }: { dict: Dict; email: string }) {
  const [values, setValues] = useState<ContactPayload>(emptyContactPayload)
  const [website, setWebsite] = useState('')
  const [errors, setErrors] = useState<ContactErrors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [message, setMessage] = useState('')

  const canSubmit = useMemo(() => isContactValid(values), [values])

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    const failing = invalidFields(values)
    if (failing.length > 0) {
      setErrors(errorsFromFields(failing, dict))
      return
    }
    setErrors({})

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
        if (Array.isArray(data.fields)) {
          setErrors(errorsFromFields(data.fields as ContactField[], dict))
          setStatus('error')
          setMessage(dict.genericError)
        } else {
          setStatus('error')
          setMessage(dict.networkError.replace('{email}', email))
        }
        return
      }

      setValues(emptyContactPayload)
      setStatus('success')
      setMessage(dict.success.replace('{email}', email))
    } catch {
      setStatus('error')
      setMessage(dict.networkError.replace('{email}', email))
    }
  }

  const setField = <K extends keyof ContactPayload>(key: K, next: ContactPayload[K]) => {
    setValues((v) => ({ ...v, [key]: next }))
  }

  const errorFor = (key: ContactField) =>
    errors[key] ? (
      <p id={`${key}-error`} role="alert" className="mt-2 text-[0.75rem] text-danger">
        {errors[key]}
      </p>
    ) : null

  const a11y = (key: ContactField) => ({
    'aria-invalid': errors[key] ? (true as const) : undefined,
    'aria-describedby': errors[key] ? `${key}-error` : undefined
  })

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-7 sm:grid-cols-2">
      <div>
        <label className={labelClass} htmlFor="name">
          {dict.name}
        </label>
        <input
          id="name"
          value={values.name}
          onChange={(e) => setField('name', e.target.value)}
          className={fieldClass}
          placeholder={dict.namePlaceholder}
          autoComplete="name"
          {...a11y('name')}
        />
        {errorFor('name')}
      </div>

      <div>
        <label className={labelClass} htmlFor="email">
          {dict.email}
        </label>
        <input
          id="email"
          type="email"
          value={values.email}
          onChange={(e) => setField('email', e.target.value)}
          className={fieldClass}
          placeholder={dict.emailPlaceholder}
          autoComplete="email"
          inputMode="email"
          {...a11y('email')}
        />
        {errorFor('email')}
      </div>

      <div>
        <label className={labelClass} htmlFor="company">
          {dict.company}
        </label>
        <input
          id="company"
          value={values.company}
          onChange={(e) => setField('company', e.target.value)}
          className={fieldClass}
          placeholder={dict.companyPlaceholder}
          autoComplete="organization"
          {...a11y('company')}
        />
        {errorFor('company')}
      </div>

      <div>
        <label className={labelClass} htmlFor="projectType">
          {dict.projectType}
        </label>
        <select
          id="projectType"
          value={values.projectType}
          onChange={(e) => setField('projectType', e.target.value)}
          className={fieldClass}
          {...a11y('projectType')}
        >
          <option value="">{dict.projectTypeSelect}</option>
          {dict.projectTypeOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        {errorFor('projectType')}
      </div>

      <div>
        <label className={labelClass} htmlFor="estimatedBudget">
          {dict.estimatedBudget}
        </label>
        <input
          id="estimatedBudget"
          value={values.estimatedBudget}
          onChange={(e) => setField('estimatedBudget', e.target.value)}
          className={fieldClass}
          placeholder={dict.estimatedBudgetPlaceholder}
          {...a11y('estimatedBudget')}
        />
        {errorFor('estimatedBudget')}
      </div>

      <div>
        <label className={labelClass} htmlFor="timeline">
          {dict.timeline}
        </label>
        <input
          id="timeline"
          value={values.timeline}
          onChange={(e) => setField('timeline', e.target.value)}
          className={fieldClass}
          placeholder={dict.timelinePlaceholder}
        />
      </div>

      <div className="sm:col-span-2">
        <label className={labelClass} htmlFor="description">
          {dict.description}
        </label>
        <textarea
          id="description"
          value={values.description}
          onChange={(e) => setField('description', e.target.value)}
          className={`${fieldClass} min-h-[120px] resize-y`}
          placeholder={dict.descriptionPlaceholder}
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
          <span className="text-[0.875rem] leading-relaxed text-ink-soft">{dict.consent}</span>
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
          ariaLabel={dict.submitAria}
        >
          {status === 'submitting' ? dict.submitting : dict.submit}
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
