import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import EnquiryForm from '@/components/EnquiryForm'
import { getSettings } from '@/lib/content'
import { SITE, fullAddress } from '@/lib/site'

export const revalidate = 300

export const metadata: Metadata = {
  title: 'Contact',
  description: `Get in touch with The Vicar, ${fullAddress}. Phone ${SITE.phone}.`,
}

export default async function ContactPage() {
  const settings = await getSettings()

  return (
    <>
      <PageHero title="Contact" eyebrow="We'd love to hear from you" image="/images/venue/terrace-crowd.jpg" />
      <section className="bg-paper px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-16 md:grid-cols-[1fr_1.4fr] md:gap-24">
          <div className="space-y-10 text-[15px]">
            <div>
              <p className="eyebrow text-rosa">Visit</p>
              <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-3 block hover:underline">
                {fullAddress}
              </a>
              <p className="mt-1 text-ink-soft">Free parking on site</p>
            </div>
            <div>
              <p className="eyebrow text-rosa">Call or email</p>
              <a href={SITE.phoneHref} className="mt-3 block hover:underline">
                {SITE.phone}
              </a>
              <a href={`mailto:${SITE.email}`} className="block hover:underline">
                {SITE.email}
              </a>
            </div>
            <div>
              <p className="eyebrow text-rosa">Hours</p>
              <dl className="mt-3 space-y-3">
                {settings.hours.map((h) => (
                  <div key={h.label}>
                    <dt className="font-medium">{h.label}</dt>
                    {h.lines.map((l) => (
                      <dd key={l} className="text-ink-soft">
                        {l}
                      </dd>
                    ))}
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div>
            <h2 className="display mb-8 text-[26px] md:text-[36px]">Send us a message</h2>
            <EnquiryForm kind="contact" />
          </div>
        </div>
      </section>
      <div className="relative h-[420px] w-full bg-sand">
        <iframe
          src={SITE.mapsEmbed}
          title="Map showing The Vicar, Dural"
          className="absolute inset-0 h-full w-full grayscale-[60%] sepia-[20%]"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </div>
    </>
  )
}
