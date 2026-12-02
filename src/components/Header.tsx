'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState, type ReactNode } from 'react'
import Logo from './Logo'
import { NAV, NAV_SECONDARY, SITE, fullAddress } from '@/lib/site'
import type { HoursBlock } from '@/lib/types'

// Slim fixed bar: logo left, booking button centre, menu toggle right
// (Dry Dock layout). Transparent over the hero, solid once scrolled.
// The menu opens a full-screen panel (mobile drawer pattern from Volpino).
export default function Header({
  bookingUrl,
  hours,
  announcement,
}: {
  bookingUrl: string
  hours: HoursBlock[]
  announcement?: ReactNode
}) {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close on route change
  useEffect(() => {
    setOpen(false) // eslint-disable-line react-hooks/set-state-in-effect -- closing the menu after navigation is the intent
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled || open

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        {!open && announcement}
        <div
          className={`transition-colors duration-300 ${
            solid ? 'bg-espresso/95 backdrop-blur-sm' : 'bg-gradient-to-b from-black/45 to-transparent'
          }`}
        >
        <div className="mx-auto grid h-[64px] max-w-[1400px] grid-cols-[1fr_auto_1fr] items-center px-5 md:h-[72px] md:px-10">
          <Link href="/" aria-label="The Vicar, home" className="justify-self-start">
            <Logo className="h-[22px] md:h-[26px]" priority />
          </Link>

          <a
            href={bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn bg-paper text-espresso border-paper hover:bg-gold hover:border-gold !px-4 !py-[9px] md:!px-6"
          >
            Book a table
          </a>

          <div className="flex items-center gap-6 justify-self-end">
            <div className="hidden items-center gap-6 xl:flex">
              {NAV.slice(0, 3).map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="eyebrow text-paper/75 transition-colors hover:text-paper"
                >
                  {l.label}
                </Link>
              ))}
            </div>
            <button
              onClick={() => setOpen((v) => !v)}
              className="flex h-10 items-center gap-3 text-paper"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              aria-controls="site-menu"
            >
              <span className="eyebrow hidden sm:inline">{open ? 'Close' : 'Menu'}</span>
              <span className="relative block h-[12px] w-[26px]">
                <span
                  className={`absolute left-0 top-0 block h-px w-full bg-current transition-transform duration-300 ${
                    open ? 'translate-y-[6px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`absolute left-0 top-[6px] block h-px w-full bg-current transition-opacity ${
                    open ? 'opacity-0' : ''
                  }`}
                />
                <span
                  className={`absolute left-0 top-[12px] block h-px w-full bg-current transition-transform duration-300 ${
                    open ? '-translate-y-[6px] -rotate-45' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
        </div>
      </header>

      {/* Full-screen menu */}
      <div
        id="site-menu"
        className={`grain fixed inset-0 z-40 overflow-y-auto bg-espresso text-paper transition-opacity duration-300 ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        aria-hidden={!open}
      >
        <div className="mx-auto grid min-h-full max-w-[1400px] gap-12 px-6 pb-12 pt-28 md:grid-cols-[1.4fr_1fr] md:px-10 md:pt-36">
          <nav className="flex flex-col">
            {NAV.map((l, i) => (
              <Link
                key={l.href}
                href={l.href}
                tabIndex={open ? 0 : -1}
                className={`display border-b border-paper/10 py-4 text-[26px] transition-all duration-500 hover:pl-3 hover:text-gold md:text-[40px] ${
                  open ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
                }`}
                style={{ transitionDelay: open ? `${80 + i * 45}ms` : '0ms' }}
              >
                {l.label}
              </Link>
            ))}
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
              {NAV_SECONDARY.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  tabIndex={open ? 0 : -1}
                  className="eyebrow text-paper/55 hover:text-paper"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </nav>

          <div className="space-y-8 text-[14px] text-paper/70 md:border-l md:border-paper/10 md:pl-12">
            <div>
              <p className="eyebrow mb-3 text-gold">Find us</p>
              <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
                {fullAddress}
              </a>
              <p className="mt-1">
                <a href={SITE.phoneHref} className="hover:text-paper">
                  {SITE.phone}
                </a>
              </p>
            </div>
            <div>
              <p className="eyebrow mb-3 text-gold">Opening hours</p>
              <dl className="space-y-3">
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
            <div className="flex gap-3">
              <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="btn btn-light">
                Instagram
              </a>
              <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className="btn btn-light">
                Facebook
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
