'use client'

import { useActionState, useTransition } from 'react'
import { useGoogleReCaptcha } from 'react-google-recaptcha-v3'
import { submitEnquiry, type EnquiryKind } from '@/app/actions/enquiry'

// Shared form for function, contact and careers enquiries (structure from
// Volpino's FunctionsEnquiryForm).

const SPACES = [
  "Rosa's Kitchen & Bar",
  "Rosa's Deck",
  'Southside Dining',
  'Southside Deck',
  'The Place',
  'The Place Courtyard',
  'Northside Courtyard',
  'Not sure yet',
]
const OCCASIONS = ['Birthday', 'Engagement', 'Wedding', 'Corporate', 'Product launch', 'Wake', 'Christmas party', 'Other']
const GUESTS = ['10 – 20', '21 – 40', '41 – 70', '71 – 120', '121 – 250']

export default function EnquiryForm({ kind, dark = false }: { kind: EnquiryKind; dark?: boolean }) {
  const [state, formAction] = useActionState(submitEnquiry, {})
  const [pending, startTransition] = useTransition()
  const recaptcha = useGoogleReCaptcha()

  const label = `eyebrow mb-2 block ${dark ? 'text-paper/60' : 'text-ink-soft'}`
  const field = `w-full border px-4 py-3 text-[15px] outline-none transition-colors ${
    dark
      ? 'border-paper/20 bg-paper/[0.06] text-paper placeholder:text-paper/35 focus:border-gold'
      : 'border-ink/20 bg-paper text-ink placeholder:text-ink-soft/50 focus:border-ink'
  }`
  const optionCls = 'text-ink bg-paper'

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const fd = new FormData(e.currentTarget)
    if (recaptcha?.executeRecaptcha) {
      try {
        fd.append('recaptchaToken', await recaptcha.executeRecaptcha(`${kind}_enquiry`))
      } catch {
        // let the server decide
      }
    }
    startTransition(() => formAction(fd))
  }

  if (state.success) {
    return (
      <div className={`border px-6 py-8 ${dark ? 'border-paper/20' : 'border-ink/15 bg-cream'}`}>
        <p className="display text-[22px]">Thank you</p>
        <p className={`mt-3 text-[15px] ${dark ? 'text-paper/70' : 'text-ink-soft'}`}>
          {kind === 'function'
            ? "Our events team will be in touch within one business day to talk through your event."
            : "We've received your message and will get back to you soon."}
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="space-y-5" noValidate>
      <input type="hidden" name="kind" value={kind} />
      <div className="hidden" aria-hidden>
        <label>
          Leave this empty
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {state.error && (
        <p role="alert" className={`text-[14px] ${dark ? 'text-gold' : 'text-rosa'}`}>
          {state.error}
        </p>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        <div>
          <label htmlFor={`${kind}-name`} className={label}>
            Name *
          </label>
          <input id={`${kind}-name`} name="name" required autoComplete="name" className={field} />
        </div>
        <div>
          <label htmlFor={`${kind}-email`} className={label}>
            Email *
          </label>
          <input id={`${kind}-email`} name="email" type="email" required autoComplete="email" className={field} />
        </div>
        <div>
          <label htmlFor={`${kind}-phone`} className={label}>
            Phone
          </label>
          <input id={`${kind}-phone`} name="phone" type="tel" autoComplete="tel" className={field} />
        </div>

        {kind === 'function' && (
          <>
            <div>
              <label htmlFor="fn-date" className={label}>
                Preferred date *
              </label>
              <input id="fn-date" name="date" type="date" required className={field} />
            </div>
            <div>
              <label htmlFor="fn-guests" className={label}>
                Guests *
              </label>
              <select id="fn-guests" name="guests" required className={field} defaultValue="">
                <option value="" disabled className={optionCls}>
                  Select
                </option>
                {GUESTS.map((g) => (
                  <option key={g} value={g} className={optionCls}>
                    {g} guests
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="fn-occasion" className={label}>
                Occasion
              </label>
              <select id="fn-occasion" name="occasion" className={field} defaultValue="">
                <option value="" className={optionCls}>
                  Select
                </option>
                {OCCASIONS.map((o) => (
                  <option key={o} value={o} className={optionCls}>
                    {o}
                  </option>
                ))}
              </select>
            </div>
            <div className="md:col-span-2">
              <label htmlFor="fn-space" className={label}>
                Space
              </label>
              <select id="fn-space" name="space" className={field} defaultValue="">
                <option value="" className={optionCls}>
                  Select
                </option>
                {SPACES.map((s) => (
                  <option key={s} value={s} className={optionCls}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </>
        )}

        {kind === 'careers' && (
          <div>
            <label htmlFor="careers-role" className={label}>
              Role you&apos;re interested in
            </label>
            <input
              id="careers-role"
              name="occasion"
              placeholder="Bar, floor, kitchen, management..."
              className={field}
            />
          </div>
        )}
      </div>

      <div>
        <label htmlFor={`${kind}-message`} className={label}>
          {kind === 'careers' ? 'Tell us about yourself' : kind === 'function' ? 'Tell us about your event' : 'Message'}
        </label>
        <textarea id={`${kind}-message`} name="message" rows={5} className={`${field} resize-y`} />
      </div>

      <button type="submit" disabled={pending} className={`btn w-full md:w-auto ${dark ? 'btn-gold' : 'btn-solid'} disabled:opacity-60`}>
        {pending ? 'Sending…' : kind === 'function' ? 'Send enquiry' : 'Send'}
      </button>
    </form>
  )
}
