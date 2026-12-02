import type { Metadata } from 'next'
import Link from 'next/link'
import PageHero from '@/components/PageHero'
import FeaturePanel from '@/components/FeaturePanel'
import Reveal from '@/components/Reveal'

export const metadata: Metadata = {
  title: 'Our Story',
  description:
    'Formerly the Vicar of Wakefield, The Vicar has been reinvented as a light-filled pub, bistro and events venue in Dural, The Hills.',
}

export default function AboutPage() {
  return (
    <>
      <PageHero title="Our Story" eyebrow="Formerly the Vicar of Wakefield" image="/images/venue/facade.jpg" />

      <section className="bg-paper px-6 py-20 text-center md:py-28">
        <Reveal className="mx-auto max-w-3xl">
          <h2 className="display text-[26px] md:text-[42px]">A modern rebirth</h2>
          <p className="mx-auto mt-7 max-w-2xl text-[16px] leading-[1.8] text-ink-soft md:text-[17px]">
            The Vicar has been masterfully reinvented from its former life as the Vicar of Wakefield. The original
            footprint of the Dural Hotel has been re-imagined to make the most of space and natural light, with oak
            timbers, marble accents and contemporary finishes that bring together style and comfort, all set against
            the backdrop of The Hills.
          </p>
        </Reveal>
      </section>

      <FeaturePanel image="/images/venue/north-side.jpg" eyebrow="Sports bar · lounge · terrace" title="Sun-drenched north side" tone="olive">
        <p>
          A relaxed, alfresco feel. The Sports Bar and Northside Lounge flow straight onto an expansive outdoor
          terrace with long lounge seating, plenty of tables and retractable umbrellas. Made for soaking up the sun
          with friends.
        </p>
      </FeaturePanel>

      <FeaturePanel image="/images/venue/south-deck.jpg" eyebrow="Dining & functions" title="Refined south side" tone="umber" reverse>
        <p>
          The south side brings together sophistication and a sense of occasion, with our main dining room, decks and
          function spaces designed for everything from intimate gatherings to large-scale celebrations.
        </p>
      </FeaturePanel>

      <FeaturePanel image="/images/food/prawns.jpg" eyebrow="Farm to table" title="The kitchen" tone="espresso">
        <p>
          An elevated take on pub classics, from the Vicar Caesar and rotisserie chicken to wood-fired pizzas, steaks,
          burgers and inventive share plates. Fresh, seasonal ingredients, cooked to excite.
        </p>
      </FeaturePanel>

      <FeaturePanel image="/images/venue/rosas-food.jpg" eyebrow="Simple Italian eatery" title="Rosa's" tone="rosa" reverse>
        <p>
          At the south end of The Vicar, Rosa&apos;s serves authentic Italian in a casual, beautifully appointed
          setting, with plates to share and a dedicated deck.
        </p>
      </FeaturePanel>

      <section className="bg-cream px-6 py-20 text-center md:py-24">
        <Reveal className="mx-auto max-w-2xl">
          <h2 className="display text-[24px] md:text-[36px]">Come and see us</h2>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/eat-drink" className="btn btn-solid">
              Eat &amp; drink
            </Link>
            <Link href="/contact" className="btn btn-dark">
              Contact
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}
