import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import WeekGrid from '@/components/WeekGrid'
import EventCard from '@/components/EventCard'
import Reveal from '@/components/Reveal'
import { getEvents, upcomingEvents, WEEK_ORDER } from '@/lib/content'

export const revalidate = 300

export const metadata: Metadata = {
  title: "What's On",
  description:
    "Weekly specials, trivia, live music, courtyard DJs, Rosa's Bottomless Brunch and big events at The Vicar, Dural.",
}

const firstDay = (e: { days: number[] }) => Math.min(...(e.days?.length ? e.days : [0]).map((d) => WEEK_ORDER.indexOf(d)))

export default async function WhatsOnPage() {
  const events = await getEvents()
  const upcoming = upcomingEvents(events)
  const weekly = events
    .filter((e) => e.kind === 'weekly')
    .sort(
      (a, b) =>
        firstDay(a) - firstDay(b) || a.sort_order - b.sort_order
    )

  return (
    <>
      <PageHero
        title="What's On"
        eyebrow="Every day at The Vicar"
        image="/images/hero/cheers.jpg"
        intro="There's always something happening. Weekly specials, live music on Thursdays, courtyard DJs on the weekend and the big games on the screens."
      />

      {upcoming.length > 0 && (
        <section className="bg-paper px-6 py-20 md:px-10 md:py-24">
          <div className="mx-auto max-w-[1400px]">
            <Reveal className="mb-12">
              <p className="eyebrow text-rosa">Don&apos;t miss</p>
              <h2 className="display mt-4 text-[28px] md:text-[44px]">Coming up</h2>
            </Reveal>
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {upcoming.map((e) => (
                <EventCard key={e.id} event={e} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="grain bg-espresso px-6 py-20 text-paper md:px-10 md:py-24">
        <div className="mx-auto max-w-[1400px]">
          <Reveal className="mb-12">
            <p className="eyebrow text-gold">At a glance</p>
            <h2 className="display mt-4 text-[28px] md:text-[44px]">The week</h2>
          </Reveal>
          <WeekGrid events={events} dark />
        </div>
      </section>

      <section className="bg-paper px-6 py-20 md:px-10 md:py-24">
        <div className="mx-auto max-w-[1400px]">
          <Reveal className="mb-12">
            <p className="eyebrow text-rosa">Every week</p>
            <h2 className="display mt-4 text-[28px] md:text-[44px]">Weekly specials</h2>
          </Reveal>
          <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {weekly.map((e) => (
              <EventCard key={e.id} event={e} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
