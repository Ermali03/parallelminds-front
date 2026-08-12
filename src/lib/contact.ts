export type ContactPayload = {
  name: string
  email: string
  company: string
  projectType: string
  estimatedBudget: string
  description: string
  timeline: string
  consent: boolean
}

export type ContactErrors = Partial<Record<keyof ContactPayload, string>>

export const emptyContactPayload: ContactPayload = {
  name: '',
  email: '',
  company: '',
  projectType: '',
  estimatedBudget: '',
  description: '',
  timeline: '',
  consent: false
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateContact(values: ContactPayload): ContactErrors {
  const errors: ContactErrors = {}

  if (values.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!emailRegex.test(values.email.trim())) errors.email = 'Please enter a valid email.'
  if (values.company.trim().length < 2) errors.company = 'Please enter your company.'
  if (values.projectType.trim().length < 2) errors.projectType = 'Please select a project type.'
  if (values.estimatedBudget.trim().length < 1) errors.estimatedBudget = 'Please add an estimated budget.'
  if (values.description.trim().length < 10) errors.description = 'Please describe your project.'
  if (!values.consent) errors.consent = 'Consent is required to submit.'

  return errors
}

export function isContactValid(values: ContactPayload): boolean {
  return Object.keys(validateContact(values)).length === 0
}
