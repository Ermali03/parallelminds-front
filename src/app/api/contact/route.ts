import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { company } from '@/config/site'
import { invalidFields, type ContactPayload } from '@/lib/contact'

const FROM_ADDRESS = process.env.CONTACT_FROM_EMAIL ?? 'onboarding@resend.dev'
const TO_ADDRESS = process.env.CONTACT_TO_EMAIL ?? company.email

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function row(label: string, value: string): string {
  return `<tr>
    <td style="padding:8px 16px 8px 0;color:#5c5c58;font-size:13px;vertical-align:top;white-space:nowrap;">${label}</td>
    <td style="padding:8px 0;color:#0b0b0b;font-size:14px;">${escapeHtml(value) || '—'}</td>
  </tr>`
}

function buildEmail(payload: ContactPayload): string {
  return `<div style="font-family:ui-sans-serif,system-ui,sans-serif;max-width:640px;">
    <h1 style="font-size:18px;color:#0b0b0b;margin:0 0 4px;">New project inquiry</h1>
    <p style="font-size:13px;color:#5c5c58;margin:0 0 20px;">Submitted from ${company.url}</p>
    <table style="border-collapse:collapse;width:100%;">
      ${row('Name', payload.name)}
      ${row('Email', payload.email)}
      ${row('Company', payload.company)}
      ${row('Project type', payload.projectType)}
      ${row('Budget', payload.estimatedBudget)}
      ${row('Timeline', payload.timeline)}
    </table>
    <p style="font-size:13px;color:#5c5c58;margin:24px 0 6px;">Project description</p>
    <p style="font-size:14px;color:#0b0b0b;line-height:1.6;white-space:pre-wrap;margin:0;">${escapeHtml(
      payload.description
    )}</p>
  </div>`
}

export async function POST(request: Request) {
  let body: ContactPayload & { website?: string }

  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request.' }, { status: 400 })
  }

  if (body.website) {
    return NextResponse.json({ ok: true })
  }

  const payload: ContactPayload = {
    name: String(body.name ?? '').slice(0, 200),
    email: String(body.email ?? '').slice(0, 200),
    company: String(body.company ?? '').slice(0, 200),
    projectType: String(body.projectType ?? '').slice(0, 100),
    estimatedBudget: String(body.estimatedBudget ?? '').slice(0, 100),
    description: String(body.description ?? '').slice(0, 5000),
    timeline: String(body.timeline ?? '').slice(0, 200),
    consent: Boolean(body.consent)
  }

  const fields = invalidFields(payload)
  if (fields.length > 0) {
    // Return the failing field names; the client renders localized messages.
    return NextResponse.json({ fields }, { status: 422 })
  }

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('RESEND_API_KEY is not set — contact form submission was not delivered.')
    return NextResponse.json(
      { error: `Our form is not accepting messages right now. Please email us at ${company.email}.` },
      { status: 503 }
    )
  }

  try {
    const resend = new Resend(apiKey)
    const { error } = await resend.emails.send({
      from: `${company.shortName} Website <${FROM_ADDRESS}>`,
      to: [TO_ADDRESS],
      replyTo: payload.email,
      subject: `New inquiry — ${payload.company} (${payload.projectType})`,
      html: buildEmail(payload)
    })

    if (error) {
      console.error('Resend rejected the contact form submission:', error)
      return NextResponse.json(
        { error: `We could not send your message. Please email us at ${company.email}.` },
        { status: 502 }
      )
    }

    return NextResponse.json({ ok: true })
  } catch (cause) {
    console.error('Unexpected error sending contact form submission:', cause)
    return NextResponse.json(
      { error: `We could not send your message. Please email us at ${company.email}.` },
      { status: 500 }
    )
  }
}
