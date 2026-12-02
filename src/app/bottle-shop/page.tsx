import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import Reveal from '@/components/Reveal'
import { getSettings } from '@/lib/content'
import { SITE } from '@/lib/site'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Bottle Shop',
  description: 'The Vicar Bottle Shop in Dural, in partnership with Super Cellars. Local and international beer, wine and spirits to take home.',
}

export default async function BottleShopPage() {
  const settings = await getSettings()
  const hours = settings.hours.find((h) => h.label.toLowerCase().includes('bottle'))

  return (
    <>
      <PageHero
        title="Bottle Shop"
        eyebrow="In partnership with Super Cellars"
        image="/images/venue/bottle-shop.jpg"
      />
      <section className="bg-paper px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-14 md:grid-cols-[1.4fr_1fr] md:gap-24">
          <Reveal>
            <h2 className="display text-[26px] md:text-[40px]">Take it home</h2>
            <div className="prose-vicar mt-6 text-[16px] leading-[1.8] text-ink-soft">
              <p>
                We&apos;re proud to partner with Super Cellars for an extensive range of take-home options: popular
                local brands, a superb selection of local and international beers, and wines from around the world.
              </p>
              <p>
                If you&apos;re in Dural, drop in and meet our knowledgeable team, or give us a call on {SITE.phone}.
              </p>
            </div>
            <a href={SITE.phoneHref} className="btn btn-solid mt-8">
              Call the bottle shop
            </a>
          </Reveal>
          <Reveal delay={120} className="self-start border border-ink/15 p-8">
            <p className="eyebrow text-rosa">Opening hours</p>
            <ul className="mt-5 space-y-2 text-[15px]">
              {(hours?.lines ?? ['Sun – Thu 12pm – 8pm', 'Fri – Sat 12pm – 10pm']).map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
            <p className="eyebrow mt-8 text-rosa">Find us</p>
            <p className="mt-4 text-[15px] text-ink-soft">
              {SITE.address.street}, {SITE.address.suburb}
              <br />
              Free parking on site
            </p>
          </Reveal>
        </div>
      </section>
    </>
  )
}
