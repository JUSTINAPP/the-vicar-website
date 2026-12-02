import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { GoogleAnalytics } from '@next/third-parties/google'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import AnnouncementBar from '@/components/AnnouncementBar'
import RecaptchaProvider from '@/components/RecaptchaProvider'
import { getSettings } from '@/lib/content'
import { SITE } from '@/lib/site'

// Archivo is variable on both weight and width, so one family covers the
// wide uppercase display type (font-stretch: 125%) and the body copy.
// Self-hosted (SIL Open Font License, see src/fonts/Archivo-OFL.txt).
const archivo = localFont({
  variable: '--font-archivo',
  display: 'swap',
  src: [
    { path: '../fonts/archivo-latin-wdth-normal.woff2', weight: '100 900', style: 'normal' },
    { path: '../fonts/archivo-latin-wdth-italic.woff2', weight: '100 900', style: 'italic' },
  ],
  declarations: [{ prop: 'font-stretch', value: '62% 125%' }],
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    template: '%s | The Vicar, Dural',
    default: 'The Vicar | Bar, Bistro, Italian & Functions in Dural, The Hills',
  },
  description:
    "The Vicar is a bar, bistro and events venue in Dural, The Hills. Hearty Bistro dining seven days, Rosa's Italian, sunny outdoor terraces, a bottle shop and function spaces for up to 250 guests.",
  icons: { icon: '/images/brand/favicon.png', apple: '/images/brand/favicon.png' },
  openGraph: {
    siteName: 'The Vicar',
    locale: 'en_AU',
    type: 'website',
    images: [{ url: '/images/hero/cheers.jpg', width: 1200, height: 630 }],
  },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': ['BarOrPub', 'Restaurant'],
  '@id': `${SITE.url}/#venue`,
  name: 'The Vicar',
  slogan: SITE.tagline,
  url: SITE.url,
  telephone: SITE.phone,
  email: SITE.email,
  image: `${SITE.url}/images/hero/cheers.jpg`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.suburb,
    addressRegion: SITE.address.state,
    postalCode: SITE.address.postcode,
    addressCountry: 'AU',
  },
  geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
  servesCuisine: ['Modern Australian', 'Italian', 'Pub food'],
  priceRange: '$$',
  acceptsReservations: true,
  hasMenu: `${SITE.url}/eat-drink`,
  sameAs: [SITE.instagram, SITE.facebook],
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      opens: '10:00',
      closes: '23:59',
    },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '10:00', closes: '22:00' },
  ],
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const settings = await getSettings()
  const bookingUrl = settings.booking_url || SITE.bookingUrl

  return (
    <html lang="en-AU" className={archivo.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-paper focus:px-4 focus:py-2"
        >
          Skip to content
        </a>
        <Header
          bookingUrl={bookingUrl}
          hours={settings.hours}
          announcement={<AnnouncementBar settings={settings} />}
        />
        <RecaptchaProvider>
          <main id="main">{children}</main>
        </RecaptchaProvider>
        <Footer hours={settings.hours} bookingUrl={bookingUrl} />
      </body>
      {process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID && <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID} />}
    </html>
  )
}
