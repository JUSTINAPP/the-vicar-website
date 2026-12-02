import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import EventCard from '@/components/EventCard'
import { eventWhen, getEvent, getEvents, getSettings } from '@/lib/content'
import { canOptimize } from '@/lib/img'
import { SITE, fullAddress } from '@/lib/site'

export const revalidate = 300

export async function generateStaticParams() {
  const events = await getEvents()
  return events.map((e) => ({ slug: e.slug }))
}

export async function generateMetadata({ params }: PageProps<'/whats-on/[slug]'>): Promise<Metadata> {
  const { slug } = await params
  const event = await getEvent(slug)
  if (!event) return {}
  return {
    title: event.title,
    description: event.summary ?? undefined,
    openGraph: event.image_url ? { images: [{ url: event.image_url }] } : undefined,
  }
}

export default async function EventPage({ params }: PageProps<'/whats-on/[slug]'>) {
  const { slug } = await params
  const [event, events, settings] = await Promise.all([getEvent(slug), getEvents(), getSettings()])
  if (!event) notFound()

  const bookingUrl = settings.booking_url || SITE.bookingUrl
  const paragraphs = (event.body || event.summary || '').split(/\n\s*\n/).filter(Boolean)
  const more = events.filter((e) => e.id !== event.id).slice(0, 4)

  const jsonLd =
    event.kind === 'event' && event.starts_at
      ? {
          '@context': 'https://schema.org',
          '@type': 'Event',
          name: event.title,
          startDate: event.starts_at,
          endDate: event.ends_at ?? undefined,
          description: event.summary ?? undefined,
          image: event.image_url ?? undefined,
          location: { '@type': 'Place', name: 'The Vicar', address: fullAddress },
        }
      : null

  return (
    <>
      {jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
      )}
      <section className="grain bg-espresso px-6 pb-20 pt-32 text-paper md:px-10 md:pb-28 md:pt-40">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 md:grid-cols-2 md:gap-20">
          <div className="relative aspect-square w-full overflow-hidden bg-umber">
            {event.image_url && (
              <Image
                src={event.image_url}
                alt={event.title}
                fill
                priority
                unoptimized={!canOptimize(event.image_url)}
                className="object-cover"
                sizes="(min-width: 768px) 50vw, 100vw"
              />
            )}
          </div>
          <div>
            <Link href="/whats-on" className="eyebrow text-paper/50 hover:text-paper">
              ← What&apos;s on
            </Link>
            <p className="eyebrow mt-8 text-gold">{eventWhen(event)}</p>
            <h1 className="display mt-4 text-[32px] md:text-[52px]">{event.title}</h1>
            {(event.time_label || event.price_label) && (
              <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-paper/15 py-5 text-[14px]">
                {event.time_label && (
                  <div>
                    <dt className="eyebrow text-paper/50">When</dt>
                    <dd className="mt-2">{event.time_label}</dd>
                  </div>
                )}
                {event.price_label && (
                  <div>
                    <dt className="eyebrow text-paper/50">Price</dt>
                    <dd className="mt-2">{event.price_label}</dd>
                  </div>
                )}
              </dl>
            )}
            <div className="prose-vicar mt-8 text-[16px] leading-[1.8] text-paper/75">
              {paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              {event.cta_url ? (
                <a href={event.cta_url} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
                  {event.cta_label || 'Book now'}
                </a>
              ) : (
                <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
                  Book a table
                </a>
              )}
              <a href={SITE.phoneHref} className="btn btn-light">
                Call {SITE.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {more.length > 0 && (
        <section className="bg-paper px-6 py-20 md:px-10 md:py-24">
          <div className="mx-auto max-w-[1400px]">
            <h2 className="display mb-12 text-[26px] md:text-[36px]">More at The Vicar</h2>
            <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
              {more.map((e) => (
                <EventCard key={e.id} event={e} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
