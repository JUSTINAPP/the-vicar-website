// Fixed venue details. Anything staff need to change week to week (hours,
// What's On, menus, announcement bar) lives in Supabase instead and is
// edited from the WHP dashboard -- see lib/content.ts.

export const SITE = {
  name: 'The Vicar',
  tagline: 'Your place in The Hills',
  url: 'https://thevicar.com.au',
  venueSlug: 'vicar',
  address: {
    street: '271 New Line Road',
    suburb: 'Dural',
    state: 'NSW',
    postcode: '2158',
  },
  phone: '(02) 9651 1811',
  phoneHref: 'tel:0296511811',
  email: 'enquiries@thevicar.com.au',
  instagram: 'https://www.instagram.com/thevicar__/',
  instagramHandle: '@thevicar__',
  facebook: 'https://www.facebook.com/vicardural',
  bookingUrl: 'https://www.sevenrooms.com/explore/thevicarvenue/reservations/create/search/',
  mapsUrl: 'https://maps.google.com/?q=The+Vicar,+271+New+Line+Road,+Dural+NSW+2158',
  mapsEmbed: 'https://www.google.com/maps?q=The+Vicar,+271+New+Line+Road,+Dural+NSW+2158&output=embed',
  geo: { lat: -33.6829, lng: 151.0285 },
} as const

export const fullAddress = `${SITE.address.street}, ${SITE.address.suburb} ${SITE.address.state} ${SITE.address.postcode}`

export const NAV = [
  { href: '/whats-on', label: "What's On" },
  { href: '/eat-drink', label: 'Eat & Drink' },
  { href: '/functions', label: 'Functions' },
  { href: '/bottle-shop', label: 'Bottle Shop' },
  { href: '/about', label: 'Our Story' },
  { href: '/contact', label: 'Contact' },
]

export const NAV_SECONDARY = [
  { href: '/bookings', label: 'Bookings' },
  { href: '/faqs', label: 'FAQs' },
  { href: '/careers', label: 'Careers' },
  { href: '/privacy', label: 'Privacy' },
]
