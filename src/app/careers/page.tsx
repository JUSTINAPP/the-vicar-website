import type { Metadata } from 'next'
import PageHero from '@/components/PageHero'
import EnquiryForm from '@/components/EnquiryForm'

export const metadata: Metadata = {
  title: 'Careers',
  description: 'Join the team at The Vicar in Dural. Bar, floor, kitchen and management roles.',
}

export default function CareersPage() {
  return (
    <>
      <PageHero title="Careers" eyebrow="Join the team" image="/images/hero/bistro-service.jpg" />
      <section className="bg-paper px-6 py-20 md:px-10 md:py-28">
        <div className="mx-auto grid max-w-[1200px] gap-16 md:grid-cols-[1fr_1.4fr] md:gap-24">
          <div>
            <h2 className="display text-[26px] md:text-[36px]">Work with us</h2>
            <p className="mt-6 text-[16px] leading-[1.8] text-ink-soft">
              We&apos;re always looking for passionate people who love hospitality and creating great moments for our
              guests. If that sounds like you, tell us a little about yourself and the kind of role you&apos;re after.
            </p>
          </div>
          <EnquiryForm kind="careers" />
        </div>
      </section>
    </>
  )
}
