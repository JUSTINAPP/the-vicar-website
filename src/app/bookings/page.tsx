import type { Metadata } from 'next'
import Link from 'next/link'
import PageHero from '@/components/PageHero'
import { getSettings } from '@/lib/content'
import { SITE } from '@/lib/site'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Bookings',
  description: 'Book a table at The Bistro or Rosa\'s at The Vicar, Dural, or enquire about a function.',
}

export default async function BookingsPage() {
  const settings = await getSettings()
  const bookingUrl = settings.booking_url || SITE.bookingUrl

  const options = [
    {
      title: 'Book a table',
      text: "The Bistro, Rosa's and Bottomless Brunch. Instant confirmation online.",
      action: (
        <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
          Book online
        </a>
      ),
    },
    {
      title: 'Functions',
      text: 'Private spaces for 10 to 250 guests. Our events team will come back to you within one business day.',
      action: (
        <Link href="/functions#enquire" className="btn btn-dark">
          Function enquiry
        </Link>
      ),
    },
    {
      title: 'Call us',
      text: 'Large groups, special requests or anything else, our team is happy to help.',
      action: (
        <a href={SITE.phoneHref} className="btn btn-dark">
          {SITE.phone}
        </a>
      ),
    },
  ]

  return (
    <>
      <PageHero title="Bookings" eyebrow="Walk-ins always welcome" image="/images/hero/south-dining.jpg" />
      <section className="bg-paper px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-px bg-ink/15 md:grid-cols-3">
          {options.map((o) => (
            <div key={o.title} className="flex flex-col bg-paper p-8 md:p-10">
              <h2 className="display text-[22px] md:text-[26px]">{o.title}</h2>
              <p className="mt-4 flex-1 text-[15px] leading-relaxed text-ink-soft">{o.text}</p>
              <div className="mt-8">{o.action}</div>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}
