import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import Faq, { FAQS } from '@/components/Faq'

export const metadata: Metadata = {
  title: 'FAQs',
  description: 'Opening hours, bookings, dietary requirements, parking, functions and more at The Vicar, Dural.',
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
}

export default function FaqsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, '\\u003c') }}
      />
      <PageHero title="FAQs" eyebrow="Good to know" image="/images/venue/north-side.jpg" />
      <section className="bg-paper px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto max-w-3xl">
          <Faq items={FAQS} />
        </div>
      </section>
    </>
  )
}
