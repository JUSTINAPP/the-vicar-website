import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import PageHero from '@/components/PageHero'
import FeaturePanel from '@/components/FeaturePanel'
import MenuLinks from '@/components/MenuLinks'
import Reveal from '@/components/Reveal'
import { getMenus, getSettings, menusFor } from '@/lib/content'
import { SITE } from '@/lib/site'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Eat & Drink',
  description:
    "The Bistro serves lunch and dinner seven days. Rosa's is our Italian eatery, with Bottomless Brunch every Saturday. Group set menu for 8 or more.",
}

export default async function EatDrinkPage() {
  const [menus, settings] = await Promise.all([getMenus(), getSettings()])
  const bookingUrl = settings.booking_url || SITE.bookingUrl
  const hoursFor = (label: string) => settings.hours.find((h) => h.label.toLowerCase().includes(label))?.lines ?? []

  return (
    <>
      <PageHero
        title="Eat & Drink"
        eyebrow="Bistro · Rosa's · Bar"
        image="/images/hero/food-spread.jpg"
        intro="Fresh, seasonal produce and generous plates, from a quick lunch in the Bistro to a long Italian afternoon at Rosa's."
      >
        <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
          Book a table
        </a>
      </PageHero>

      <FeaturePanel
        id="bistro"
        image="/images/venue/bistro-crowd.jpg"
        eyebrow={hoursFor('bistro').join(' · ') || 'Lunch & dinner, 7 days'}
        title="The Bistro"
        tone="espresso"
        actions={<MenuLinks menus={menusFor(menus, 'bistro')} />}
      >
        <p>
          An elevated take on pub classics. Expect the Vicar Caesar, rotisserie chicken, wood-fired pizzas, steaks,
          burgers and creative share plates, all built on fresh, seasonal, locally sourced ingredients.
        </p>
        <p>Served for lunch and dinner seven days a week. Kids menu available.</p>
      </FeaturePanel>

      <FeaturePanel
        id="rosas"
        image="/images/venue/rosas-food.jpg"
        eyebrow={hoursFor('rosa').join(' · ') || 'Thursday to Sunday'}
        title="Rosa's"
        tone="rosa"
        reverse
        actions={<MenuLinks menus={menusFor(menus, 'rosas')} />}
      >
        <p>
          Rosa&apos;s is our dedicated Italian eatery at the south end of The Vicar. Simple, refined and made for
          sharing: artisanal pasta, seasonal plates and a considered wine list.
        </p>
        <p>
          Dinner Thursday and Friday, lunch and dinner Saturday, and Sunday lunch. Dine inside or out on Rosa&apos;s
          deck.
        </p>
      </FeaturePanel>

      <FeaturePanel
        id="brunch"
        image="/images/venue/rosas-deck.jpg"
        eyebrow="Saturdays from 11:30am · $99pp"
        title="Bottomless Brunch"
        tone="olive"
        actions={
          <>
            <MenuLinks menus={menusFor(menus, 'brunch')} />
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
              Book brunch
            </a>
          </>
        }
      >
        <p>
          Settle in for a long lunch at Rosa&apos;s: a three-course sharing menu and a two-hour beverage package, every
          Saturday from 11:30am.
        </p>
        <p>Minimum 4 guests. Bookings essential.</p>
      </FeaturePanel>

      <section id="group-dining" className="bg-paper px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 md:grid-cols-2 md:gap-20">
          <Reveal>
            <p className="eyebrow text-rosa">Groups of 8 or more</p>
            <h2 className="display mt-4 text-[28px] md:text-[44px]">Group dining</h2>
            <p className="mt-6 text-[16px] leading-[1.8] text-ink-soft">
              Bringing the whole crew? Our group set menu is $72 per head for groups of eight or more, with a selection
              of our signature dishes to share. For bigger celebrations, private spaces and function packages, talk to
              our events team.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <MenuLinks menus={menusFor(menus, 'group')} light={false} />
              <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
                Book for a group
              </a>
              <Link href="/functions" className="btn btn-dark">
                Functions
              </Link>
            </div>
          </Reveal>
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <Image
              src="/images/venue/the-place-guests.jpg"
              alt="A group enjoying drinks at The Vicar"
              fill
              className="object-cover"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
          </div>
        </div>
      </section>

      <section className="grain bg-espresso px-6 py-20 text-center text-paper md:py-24">
        <Reveal className="mx-auto max-w-2xl">
          <p className="eyebrow text-gold">At the bar</p>
          <h2 className="display mt-4 text-[26px] md:text-[40px]">Pints, jugs &amp; cocktails</h2>
          <p className="mt-6 text-[16px] leading-[1.8] text-paper/70">
            Cold pints and schooners, house beer and wine, cocktail jugs and margaritas, plus Members Happy Hour every
            weekday from 3pm.
          </p>
          <Link href="/whats-on" className="btn btn-light mt-8">
            See this week&apos;s specials
          </Link>
        </Reveal>
      </section>
    </>
  )
}
