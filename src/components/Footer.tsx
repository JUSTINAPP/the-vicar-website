import Link from 'next/link'
import Logo from './Logo'
import { NAV, NAV_SECONDARY, SITE, fullAddress } from '@/lib/site'
import type { HoursBlock } from '@/lib/types'

export default function Footer({ hours, bookingUrl }: { hours: HoursBlock[]; bookingUrl: string }) {
  return (
    <footer className="grain bg-espresso text-paper">
      <div className="mx-auto max-w-[1400px] px-6 pb-10 pt-16 md:px-10 md:pt-24">
        <div className="flex flex-col items-start justify-between gap-8 border-b border-paper/10 pb-12 md:flex-row md:items-end">
          <div>
            <Logo className="h-[34px] md:h-[44px]" />
            <p className="eyebrow mt-4 text-paper/50">{SITE.tagline}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={bookingUrl} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
              Book a table
            </a>
            <Link href="/functions#enquire" className="btn btn-light">
              Function enquiry
            </Link>
          </div>
        </div>

        <div className="grid gap-10 py-12 text-[14px] leading-relaxed text-paper/65 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="eyebrow mb-4 text-gold">Visit</p>
            <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="block hover:text-paper">
              {SITE.address.street}
              <br />
              {SITE.address.suburb} {SITE.address.state} {SITE.address.postcode}
            </a>
            <a href={SITE.phoneHref} className="mt-3 block hover:text-paper">
              {SITE.phone}
            </a>
            <a href={`mailto:${SITE.email}`} className="block hover:text-paper">
              {SITE.email}
            </a>
          </div>

          <div className="lg:col-span-2">
            <p className="eyebrow mb-4 text-gold">Hours</p>
            <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {hours.map((h) => (
                <div key={h.label}>
                  <dt className="text-paper">{h.label}</dt>
                  {h.lines.map((line) => (
                    <dd key={line}>{line}</dd>
                  ))}
                </div>
              ))}
            </dl>
          </div>

          <div>
            <p className="eyebrow mb-4 text-gold">Explore</p>
            <ul className="grid grid-cols-2 gap-y-1.5 lg:grid-cols-1">
              {[...NAV, ...NAV_SECONDARY].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-paper">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-4 border-t border-paper/10 pt-6 text-[12px] text-paper/40 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} The Vicar · {fullAddress} · Part of Whitehouse Property Group
          </p>
          <div className="flex gap-5">
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
              Instagram
            </a>
            <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
              Facebook
            </a>
            <Link href="/privacy" className="hover:text-paper">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
