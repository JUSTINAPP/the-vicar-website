'use server'

import { Resend } from 'resend'
import { SITE } from '@/lib/site'

// One action for all three website forms. Each enquiry is saved to the
// site_enquiries table (shown in the WHP dashboard -> Website -> Enquiries)
// and, if Resend is configured, emailed to the venue.

export type EnquiryKind = 'function' | 'contact' | 'careers'
export type EnquiryState = { success?: boolean; error?: string }

const LABELS: Record<EnquiryKind, string> = {
  function: 'Function enquiry',
  contact: 'Website enquiry',
  careers: 'Careers enquiry',
}

async function verifyRecaptcha(token: string | null): Promise<boolean> {
  const secret = process.env.RECAPTCHA_SECRET_KEY
  if (!secret) return true // not configured yet: don't block real guests
  if (!token) return false
  try {
    const res = await fetch('https://www.google.com/recaptcha/api/siteverify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ secret, response: token }),
    })
    const data = await res.json()
    return data.success === true && (typeof data.score !== 'number' || data.score >= 0.3)
  } catch (err) {
    console.error('[enquiry] reCAPTCHA check failed', err)
    return false
  }
}

const str = (fd: FormData, key: string, max = 2000) => {
  const v = fd.get(key)
  return typeof v === 'string' && v.trim() ? v.trim().slice(0, max) : null
}

export async function submitEnquiry(_prev: EnquiryState, fd: FormData): Promise<EnquiryState> {
  const kind = str(fd, 'kind') as EnquiryKind | null
  if (!kind || !(kind in LABELS)) return { error: 'Something went wrong. Please try again.' }

  // Honeypot: real people never fill this hidden field.
  if (str(fd, 'company_website')) return { success: true }

  const row = {
    venue_slug: SITE.venueSlug,
    kind,
    name: str(fd, 'name', 200),
    email: str(fd, 'email', 200),
    phone: str(fd, 'phone', 50),
    event_date: str(fd, 'date', 20),
    guests: str(fd, 'guests', 50),
    occasion: str(fd, 'occasion', 100),
    space: str(fd, 'space', 100),
    message: str(fd, 'message', 4000),
  }

  if (!row.name || !row.email) return { error: 'Please add your name and email.' }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(row.email)) return { error: 'Please check your email address.' }
  if (kind === 'function' && (!row.event_date || !row.guests)) {
    return { error: 'Please add a preferred date and number of guests.' }
  }

  if (!(await verifyRecaptcha(str(fd, 'recaptchaToken', 4000)))) {
    return { error: 'We could not verify this submission. Please try again or call us.' }
  }

  let saved = false
  let emailed = false

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (url && key) {
    try {
      const res = await fetch(`${url}/rest/v1/site_enquiries`, {
        method: 'POST',
        headers: {
          apikey: key,
          Authorization: `Bearer ${key}`,
          'Content-Type': 'application/json',
          Prefer: 'return=minimal',
        },
        body: JSON.stringify(row),
      })
      saved = res.ok
      if (!res.ok) console.error('[enquiry] save failed', res.status, await res.text())
    } catch (err) {
      console.error('[enquiry] save failed', err)
    }
  }

  if (process.env.RESEND_API_KEY) {
    try {
      const resend = new Resend(process.env.RESEND_API_KEY)
      const lines = [
        `Name: ${row.name}`,
        `Email: ${row.email}`,
        `Phone: ${row.phone ?? 'Not provided'}`,
        row.event_date && `Preferred date: ${row.event_date}`,
        row.guests && `Guests: ${row.guests}`,
        row.occasion && `Occasion: ${row.occasion}`,
        row.space && `Space: ${row.space}`,
        '',
        row.message ?? 'No message',
      ].filter((l): l is string => typeof l === 'string')
      const { error } = await resend.emails.send({
        from: process.env.ENQUIRY_EMAIL_FROM ?? 'The Vicar Website <noreply@thevicar.com.au>',
        to: process.env.ENQUIRY_EMAIL_TO ?? SITE.email,
        replyTo: row.email,
        subject: `${LABELS[kind]} from ${row.name}`,
        text: lines.join('\n'),
      })
      emailed = !error
      if (error) console.error('[enquiry] email failed', error)
    } catch (err) {
      console.error('[enquiry] email failed', err)
    }
  }

  if (!saved && !emailed) {
    return { error: `Sorry, that didn't go through. Please call us on ${SITE.phone} or email ${SITE.email}.` }
  }
  return { success: true }
}
