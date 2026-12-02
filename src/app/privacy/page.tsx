import type { Metadata } from 'next'
import { SITE } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  robots: { index: false },
}

// NOTE: general starting text only. Have the client (or their lawyer)
// review it before launch.
export default function PrivacyPage() {
  return (
    <section className="bg-paper px-6 pb-24 pt-36 md:px-10 md:pt-44">
      <div className="prose-vicar mx-auto max-w-3xl text-[15px] leading-[1.8] text-ink-soft">
        <h1 className="display mb-10 text-[30px] text-ink md:text-[44px]">Privacy Policy</h1>
        <p>
          The Vicar respects your privacy. This policy explains how we collect and use personal information through
          this website.
        </p>
        <h2 className="eyebrow !mt-10 text-ink">What we collect</h2>
        <p>
          When you send an enquiry, we collect the details you give us, such as your name, email address, phone number
          and information about your booking or event. Bookings made online are handled by our reservations provider,
          SevenRooms, under its own privacy policy. We may also collect anonymous usage data through analytics tools.
        </p>
        <h2 className="eyebrow !mt-10 text-ink">How we use it</h2>
        <p>
          We use your information to respond to your enquiry, manage your booking or event, and improve our venue and
          website. We do not sell your personal information.
        </p>
        <h2 className="eyebrow !mt-10 text-ink">Access and contact</h2>
        <p>
          You can ask to see or correct the information we hold about you at any time. Contact us at{' '}
          <a href={`mailto:${SITE.email}`} className="text-ink underline underline-offset-4">
            {SITE.email}
          </a>{' '}
          or {SITE.phone}.
        </p>
      </div>
    </section>
  )
}
