import Image from 'next/image'
import Link from 'next/link'
import HeroSlideshow from '@/components/HeroSlideshow'
import Logo from '@/components/Logo'
import OpenToday from '@/components/OpenToday'
import FeaturePanel from '@/components/FeaturePanel'
import MenuLinks from '@/components/MenuLinks'
import WeekGrid from '@/components/WeekGrid'
import EventCard from '@/components/EventCard'
import Faq, { FAQS } from '@/components/Faq'
import Reveal from '@/components/Reveal'
import { getEvents, getMenus, getSettings, menusFor, sydneyNow, upcomingEvents } from '@/lib/content'
import { SITE, fullAddress } from '@/lib/site'

export const revalidate = 300

const HERO_SLIDES = [
  '/images/hero/cheers.jpg',
  '/images/hero/south-dining.jpg',
  '/images/hero/food-spread.jpg',
  '/images/hero/north-terrace.jpg',
  '/images/hero/bistro-service.jpg',
]

const GALLERY = [
  { src: '/images/venue/drinks.jpg', alt: 'Rosé and an espresso martini' },
  { src: '/images/food/prawns.jpg', alt: 'Grilled king prawns' },
  { src: '/images/venue/dog-kelpie.jpg', alt: 'A four-legged regular on the deck' },
  { src: '/images/venue/the-place-group.jpg', alt: 'Friends at The Place' },
  { src: '/images/food/kingfish.jpg', alt: 'Kingfish crudo' },
  { src: '/images/venue/spritz.jpg', alt: 'Spritzes on the deck' },
]

export default async function Home() {
  const [settings, events, menus] = await Promise.all([getSettings(), getEvents(), getMenus()])
  const bookingUrl = settings.booking_url || SITE.bookingUrl

  // Today's weekly specials first, then the rest of the week, then any one-off events up front.
  const today = sydneyNow().day
  const weekly = events.filter((e) => e.kind === 'weekly')
  const rotated = [...weekly].sort((a, b) => {
    const next = (days: number[]) => Math.min(...(days.length ? days : [0]).map((d) => (d - today + 7) % 7))
    const da = next(a.days ?? [])
    const db = next(b.days ?? [])
    return da - db || a.sort_order - b.sort_order
  })
  const highlights = [...upcomingEvents(events), ...rotated].slice(0, 4)

  return (
    <>
      {/* Hero */}
      <section className="relative flex h-[100svh] min-h-[600px] items-center justify-center overflow-hidden bg-espresso text-paper">
        <HeroSlideshow slides={HERO_SLIDES} />
        <div className="absolute inset-0 bg-espresso/45" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-espresso/70 to-transparent" />

        <div className="relative mx-6 w-full max-w-[880px] border border-paper/80 px-6 py-12 text-center md:px-16 md:py-16">
          <h1 className="sr-only">The Vicar, Dural</h1>
          <Logo className="mx-auto h-[64px] sm:h-[96px] md:h-[128px]" priority />
          <p className="display mt-6 text-[13px] !tracking-[0.32em] md:text-[17px]">{SITE.tagline}</p>
        </div>

        <div className="absolute inset-x-0 bottom-10 flex flex-wrap justify-center gap-3 px-6">
          <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
            Book a table
          </a>
          <Link href="/whats-on" className="btn btn-light">
            What&apos;s on
          </Link>
        </div>
      </section>

      <OpenToday venueHours={settings.venue_hours} />

      {/* Intro */}
      <section className="bg-paper px-6 py-20 text-center md:py-28">
        <Reveal className="mx-auto max-w-3xl">
          <p className="eyebrow text-rosa">Dural · The Hills</p>
          <h2 className="display mt-5 text-[28px] md:text-[46px]">A local for every occasion</h2>
          <p className="mx-auto mt-7 max-w-2xl text-[16px] leading-[1.8] text-ink-soft md:text-[17px]">
            Reinvented from the much-loved Vicar of Wakefield, The Vicar is a light-filled pub, bistro and events
            venue on New Line Road. Long lunches on the sunny north terrace, Italian at Rosa&apos;s, the game in the
            sports bar, and spaces for celebrations of 10 to 250. Your place in The Hills.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Link href="/eat-drink" className="btn btn-dark">
              Eat &amp; drink
            </Link>
            <Link href="/about" className="btn btn-dark">
              Our story
            </Link>
          </div>
        </Reveal>
      </section>

      {/* Checkerboard of spaces */}
      <FeaturePanel
        id="bistro"
        image="/images/venue/bistro-crowd.jpg"
        eyebrow="Lunch & dinner, 7 days"
        title="The Bistro"
        tone="espresso"
        actions={
          <>
            <MenuLinks menus={menusFor(menus, 'bistro')} />
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-light">
              Book
            </a>
          </>
        }
      >
        <p>
          Generous, flavour-driven food built on locally sourced produce. Rotisserie chicken, steaks off the grill,
          wood-fired pizza, burgers and share plates, served from 11:30am to 9pm every day.
        </p>
      </FeaturePanel>

      <FeaturePanel
        id="rosas"
        image="/images/venue/rosas-space.jpg"
        eyebrow="Thursday to Sunday"
        title="Rosa's"
        tone="rosa"
        reverse
        actions={
          <>
            <MenuLinks menus={menusFor(menus, 'rosas')} />
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-light">
              Book Rosa&apos;s
            </a>
          </>
        }
      >
        <p>
          Our simple Italian eatery at the south end of The Vicar. Handmade pasta, seasonal plates to share and a
          considered wine list, inside or out on Rosa&apos;s deck. Bottomless Brunch every Saturday from 11:30am.
        </p>
      </FeaturePanel>

      <FeaturePanel
        id="north-side"
        image="/images/venue/north-side.jpg"
        eyebrow="Sports bar & outdoor terrace"
        title="The North Side"
        tone="olive"
        actions={
          <Link href="/whats-on" className="btn btn-light">
            What&apos;s on
          </Link>
        }
      >
        <p>
          Sun-drenched and easy-going. The Sports Bar and Northside Lounge open onto a big outdoor terrace with long
          lounges, plenty of tables and retractable umbrellas.
        </p>
      </FeaturePanel>

      <FeaturePanel
        id="functions"
        image="/images/venue/the-place-courtyard.jpg"
        eyebrow="10 to 250 guests"
        title="Functions"
        tone="umber"
        reverse
        actions={
          <>
            <Link href="/functions" className="btn btn-light">
              Our spaces
            </Link>
            <Link href="/functions#enquire" className="btn btn-gold">
              Enquire
            </Link>
          </>
        }
      >
        <p>
          Seven spaces across the venue, from an intimate deck for 20 to The Place and its courtyard for up to 250.
          Birthdays, engagements, product launches and corporate events, looked after by our own events team.
        </p>
      </FeaturePanel>

      <FeaturePanel
        id="bottle-shop"
        image="/images/venue/bottle-shop.jpg"
        eyebrow="With Super Cellars"
        title="Bottle Shop"
        tone="cream"
        actions={
          <Link href="/bottle-shop" className="btn btn-dark">
            Visit the bottle shop
          </Link>
        }
      >
        <p>
          Local favourites, craft and imported beer, and wines from around the world to take home. Open from 12pm
          daily, until 10pm on Fridays and Saturdays.
        </p>
      </FeaturePanel>

      {/* The week */}
      <section className="grain bg-espresso px-6 py-20 text-paper md:px-10 md:py-28">
        <div className="mx-auto max-w-[1400px]">
          <Reveal className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow text-gold">Specials, music & more</p>
              <h2 className="display mt-4 text-[30px] md:text-[48px]">The week at The Vicar</h2>
            </div>
            <Link href="/whats-on" className="btn btn-light self-start md:self-auto">
              All of what&apos;s on
            </Link>
          </Reveal>
          <WeekGrid events={events} dark />
        </div>
      </section>

      {/* Highlights */}
      {highlights.length > 0 && (
        <section className="bg-paper px-6 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-[1400px]">
            <Reveal className="mb-12 text-center">
              <p className="eyebrow text-rosa">Coming up</p>
              <h2 className="display mt-4 text-[28px] md:text-[44px]">What&apos;s on</h2>
            </Reveal>
            <div className="no-scrollbar -mx-6 flex snap-x gap-6 overflow-x-auto px-6 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4">
              {highlights.map((e) => (
                <div key={e.id} className="w-[78vw] shrink-0 snap-start sm:w-auto">
                  <EventCard event={e} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Gallery strip */}
      <section className="bg-cream pb-20 pt-4 md:pb-28">
        <div className="no-scrollbar flex gap-3 overflow-x-auto px-3">
          {GALLERY.map((g) => (
            <div key={g.src} className="relative aspect-[4/5] w-[62vw] shrink-0 sm:w-[34vw] lg:w-[22vw]">
              <Image src={g.src} alt={g.alt} fill className="object-cover" sizes="(min-width: 1024px) 22vw, 62vw" />
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="link-arrow">
            Follow {SITE.instagramHandle}
          </a>
        </div>
      </section>

      {/* FAQ + location */}
      <section className="bg-paper px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-16 lg:grid-cols-2">
          <div>
            <p className="eyebrow text-rosa">Good to know</p>
            <h2 className="display mb-10 mt-4 text-[28px] md:text-[40px]">FAQs</h2>
            <Faq items={FAQS.slice(0, 6)} />
            <Link href="/faqs" className="link-arrow mt-8 inline-block">
              All FAQs
            </Link>
          </div>
          <div>
            <p className="eyebrow text-rosa">Find us</p>
            <h2 className="display mb-10 mt-4 text-[28px] md:text-[40px]">Location</h2>
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-sand">
              <iframe
                src={SITE.mapsEmbed}
                title="Map showing The Vicar, Dural"
                className="absolute inset-0 h-full w-full grayscale-[60%] sepia-[20%]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <p className="mt-6 text-[15px] text-ink-soft">
              {fullAddress} · Free parking on site
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
