import type { Metadata } from 'next'
import Image from 'next/image'
import PageHero from '@/components/PageHero'
import EnquiryForm from '@/components/EnquiryForm'
import MenuLinks from '@/components/MenuLinks'
import Reveal from '@/components/Reveal'
import { getMenus, menusFor } from '@/lib/content'
import { SITE } from '@/lib/site'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Functions & Events',
  description:
    'Function spaces in Dural for 10 to 250 guests. Birthdays, engagements, product launches and corporate events at The Vicar.',
}

const SPACES = [
  {
    name: "Rosa's Kitchen & Bar",
    capacity: '70 seated · 120 cocktail',
    text: "A space for medium functions, with Rosa's à la carte and sharing menus.",
    image: '/images/venue/rosas-space.jpg',
  },
  {
    name: "Rosa's Deck",
    capacity: '20 – 40 cocktail',
    text: 'An intimate deck for smaller cocktail events, with a curated bar menu and finger food.',
    image: '/images/venue/rosas-deck.jpg',
  },
  {
    name: 'Southside Dining',
    capacity: 'Group lunches & dinners',
    text: 'Our main dining room, ideal for group luncheons and dinners. Ask us about group bookings and function packs.',
    image: '/images/hero/south-dining.jpg',
  },
  {
    name: 'Southside Deck',
    capacity: 'Up to 100',
    text: 'Outdoor space for luncheons, celebrations and cocktail parties, with the Bistro menu or finger food.',
    image: '/images/venue/south-deck.jpg',
  },
  {
    name: 'The Place',
    capacity: '120 seated · 250 cocktail',
    text: 'Our largest space: an open-plan setting for big celebrations and corporate events.',
    image: '/images/venue/the-place.jpg',
  },
  {
    name: 'The Place Courtyard',
    capacity: '20 – 100',
    text: 'Right beside The Place. Book it on its own for a cocktail or private party, or together with The Place.',
    image: '/images/venue/the-place-courtyard.jpg',
  },
  {
    name: 'Northside Courtyard',
    capacity: '10 – 50',
    text: 'A flexible outdoor space for smaller events, with the Bistro menu and finger food.',
    image: '/images/venue/northside-courtyard.jpg',
  },
]

const OCCASIONS = ['Birthdays', 'Engagements', 'Product launches', 'Corporate functions']

export default async function FunctionsPage() {
  const menus = await getMenus()
  const packs = menusFor(menus, 'functions')

  return (
    <>
      <PageHero
        title="Functions"
        eyebrow="10 to 250 guests"
        image="/images/venue/function-crowd.jpg"
        intro="Whatever the occasion, The Vicar has a space to suit, from intimate gatherings to grand celebrations. Our events team will help you plan every detail."
      >
        <a href="#enquire" className="btn btn-gold">
          Make an enquiry
        </a>
        <MenuLinks menus={packs} />
      </PageHero>

      <section className="border-b border-ink/10 bg-cream">
        <ul className="mx-auto flex max-w-[1400px] flex-wrap justify-center gap-x-10 gap-y-3 px-6 py-6 md:px-10">
          {OCCASIONS.map((o) => (
            <li key={o} className="eyebrow text-ink">
              {o}
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-paper px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-[1400px]">
          <Reveal className="mb-14 max-w-2xl">
            <p className="eyebrow text-rosa">Seven spaces</p>
            <h2 className="display mt-4 text-[28px] md:text-[44px]">Our spaces</h2>
          </Reveal>
          <div className="grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-3">
            {SPACES.map((s, i) => (
              <Reveal key={s.name} delay={(i % 3) * 90}>
                <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                  <Image src={s.image} alt={s.name} fill className="object-cover" sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" />
                </div>
                <p className="eyebrow mt-5 text-rosa">{s.capacity}</p>
                <h3 className="display mt-2 text-[20px] md:text-[22px]">{s.name}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">{s.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="enquire" className="grain bg-espresso px-6 py-20 text-paper md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-14 md:grid-cols-[1fr_1.4fr] md:gap-20">
          <div>
            <p className="eyebrow text-gold">Let&apos;s plan it</p>
            <h2 className="display mt-4 text-[28px] md:text-[44px]">Function enquiry</h2>
            <p className="mt-6 text-[16px] leading-[1.8] text-paper/70">
              Tell us a little about your event and our events team will be in touch within one business day with
              availability, packages and pricing.
            </p>
            <p className="mt-6 text-[15px] text-paper/70">
              Prefer to talk?{' '}
              <a href={SITE.phoneHref} className="text-paper underline underline-offset-4">
                {SITE.phone}
              </a>
            </p>
          </div>
          <EnquiryForm kind="function" dark />
        </div>
      </section>
    </>
  )
}
