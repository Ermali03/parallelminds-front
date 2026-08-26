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

export type ContactField = keyof ContactPayload

export type ContactErrors = Partial<Record<ContactField, string>>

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

/**
 * Returns the list of fields that fail validation. Messages are resolved by the
 * caller from the active locale, so validation stays language-agnostic and can
 * run on both the client and the server.
 */
export function invalidFields(values: ContactPayload): ContactField[] {
  const fields: ContactField[] = []

  if (values.name.trim().length < 2) fields.push('name')
  if (!emailRegex.test(values.email.trim())) fields.push('email')
  if (values.company.trim().length < 2) fields.push('company')
  if (values.projectType.trim().length < 2) fields.push('projectType')
  if (values.estimatedBudget.trim().length < 1) fields.push('estimatedBudget')
  if (values.description.trim().length < 10) fields.push('description')
  if (!values.consent) fields.push('consent')

  return fields
}

export function isContactValid(values: ContactPayload): boolean {
  return invalidFields(values).length === 0
}
