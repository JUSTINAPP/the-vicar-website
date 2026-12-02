import Image from 'next/image'
import Link from 'next/link'
import { eventWhen } from '@/lib/content'
import { canOptimize } from '@/lib/img'
import type { SiteEvent } from '@/lib/types'

// Square social-tile card, like the What's On grid on The Dry Dock.
export default function EventCard({ event, dark = false }: { event: SiteEvent; dark?: boolean }) {
  return (
    <Link href={`/whats-on/${event.slug}`} className="group block">
      <div className="relative aspect-square overflow-hidden bg-sand">
        {event.image_url ? (
          <Image
            src={event.image_url}
            alt={event.title}
            fill
            unoptimized={!canOptimize(event.image_url)}
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 45vw, 80vw"
          />
        ) : (
          <div className="grain absolute inset-0 flex items-center justify-center bg-umber p-6 text-center text-paper">
            <span className="display text-[22px]">{event.title}</span>
          </div>
        )}
        {event.price_label && (
          <span className="eyebrow absolute left-3 top-3 bg-paper px-2.5 py-1.5 text-espresso">{event.price_label}</span>
        )}
      </div>
      <p className={`eyebrow mt-4 ${dark ? 'text-gold' : 'text-rosa'}`}>{eventWhen(event)}</p>
      <h3 className="display mt-2 text-[18px] md:text-[20px]">{event.title}</h3>
      {event.summary && (
        <p className={`mt-2 text-[14px] leading-relaxed ${dark ? 'text-paper/65' : 'text-ink-soft'}`}>{event.summary}</p>
      )}
      <span className="link-arrow mt-4 inline-block">More</span>
    </Link>
  )
}
