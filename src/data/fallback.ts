// Used when Supabase isn't configured yet or can't be reached, so the site
// always renders. Mirrors the seed rows in supabase/website_content.sql --
// once the database is live, edit content from the WHP dashboard, not here.

import type { SiteEvent, SiteMenu, SiteSettings } from '@/lib/types'

export const FALLBACK_SETTINGS: SiteSettings = {
  announcement_enabled: true,
  announcement_text: "Rosa's Bottomless Brunch, every Saturday from 11:30am",
  announcement_url: '/whats-on/rosas-bottomless-brunch',
  booking_url: 'https://www.sevenrooms.com/explore/thevicarvenue/reservations/create/search/',
  hours: [
    { label: 'The Vicar', lines: ['Mon – Sat 10am – midnight', 'Sunday 10am – 10pm'] },
    { label: 'The Bistro', lines: ['Lunch & dinner, 7 days', '11:30am – 9pm'] },
    { label: "Rosa's", lines: ['Thu – Fri 5pm – 9pm', 'Sat 12 – 3pm & 5 – 9pm', 'Sun 12 – 3pm'] },
    { label: 'Bottle Shop', lines: ['Sun – Thu 12pm – 8pm', 'Fri – Sat 12pm – 10pm'] },
  ],
  venue_hours: [
    { day: 0, open: '10:00', close: '22:00' },
    { day: 1, open: '10:00', close: '24:00' },
    { day: 2, open: '10:00', close: '24:00' },
    { day: 3, open: '10:00', close: '24:00' },
    { day: 4, open: '10:00', close: '24:00' },
    { day: 5, open: '10:00', close: '24:00' },
    { day: 6, open: '10:00', close: '24:00' },
  ],
}

function weekly(
  sort_order: number,
  slug: string,
  title: string,
  days: number[],
  time_label: string | null,
  price_label: string | null,
  summary: string,
  body: string,
  image: string
): SiteEvent {
  return {
    id: `fallback-${slug}`,
    kind: 'weekly',
    title,
    slug,
    days,
    starts_at: null,
    ends_at: null,
    time_label,
    price_label,
    summary,
    body,
    image_url: `/images/events/${image}`,
    cta_label: null,
    cta_url: null,
    featured: false,
    sort_order,
  }
}

export const FALLBACK_EVENTS: SiteEvent[] = [
  weekly(10, 'happy-hour', 'Members Happy Hour', [1, 2, 3, 4, 5], '3 – 6pm', '$7 house beer & wine',
    '$7 house beer and wine for members, every weekday from 3pm.',
    'Members Happy Hour at The Vicar. Join us for $7 house beer and wine, weekdays from 3 to 6pm.',
    'happy-hour.jpg'),
  weekly(20, 'tuesday-trivia', 'Tuesday Rump Steak & Trivia', [2], 'Steak all day · Trivia from 7pm', '$20 rump steak',
    "Dural's best quiz night with a $20 rump steak special.",
    "Join us every Tuesday at 7pm for trivia night at The Vicar. Enjoy Dural's best quiz paired with a $20 rump steak special, available all day.\n\nGather your mates for an evening of fun and feasting.",
    'trivia.jpg'),
  weekly(30, 'wednesday-schnitzel-parmy', 'Schnitzel & Parmy Wednesday', [3], 'All day', 'Schnitzel $20 · Parmy $25',
    'Chicken schnitzel $20 and chicken parmigiana $25. Midweek sorted.',
    'Wednesday specials at The Vicar. Chicken schnitzel $20 and chicken parmigiana $25, served with rocket salad, fries and a sauce of your choice.',
    'parmy.jpg'),
  weekly(35, 'line-dancing', 'Line Dancing', [3], 'Every other Wednesday, 6:30 – 8pm', null,
    'Dust off your boots for a night of line dancing.',
    'Dust off your boots and join us every other Wednesday for a night of line dancing at The Vicar, Dural. Classes run from 6:30pm to 8pm.',
    'line-dancing.jpg'),
  weekly(40, 'thursday-pizza-pints', 'Pizza & Pints Thursday', [4], 'From 5pm', '$20 pizza',
    'Pints for schooner prices from 5pm, $20 pizza and the Members Badge Draw.',
    'Thursday at The Vicar: pints for the price of schooners from 5pm, win in our Members Badge Draw and enjoy a $20 pizza.',
    'pizza.jpg'),
  weekly(45, 'thursday-nights-live', 'Thursday Nights Live', [4], 'Doors from 8pm', null,
    'Live music from rotating local artists and bands.',
    'Live music at The Vicar. Rotating local artists and bands every Thursday, doors from 8pm.',
    'live-music.jpg'),
  weekly(50, 'friday-joker-poker', 'Joker Poker & Courtyard DJs', [5], 'From 5pm', '$15 margaritas',
    '$15 margs, meat raffle, Joker Poker and courtyard DJs. The weekend starts here.',
    'Fridays at The Vicar. $15 margaritas, meat raffle, Joker Poker and courtyard DJs. The weekend starts here.',
    'friday.jpg'),
  weekly(60, 'rosas-bottomless-brunch', "Rosa's Bottomless Brunch", [6], 'Saturdays from 11:30am', '$99pp',
    'Three-course sharing menu with a two-hour beverage package. Bookings essential.',
    "Settle in for a long lunch at Rosa's: a three-course sharing menu and two-hour beverage package, every Saturday from 11:30am.\n\n$99 per person. Minimum 4 guests. Bookings essential.",
    'bottomless-brunch.jpg'),
  weekly(65, 'saturday-cocktail-hour', 'Saturday Cocktail Hour', [6], '4 – 6pm', '$30 jugs',
    '$30 jugs and courtyard DJs to start the weekend.',
    'Saturdays at The Vicar: Cocktail Hour from 4 to 6pm with $30 jugs and live beats from our courtyard DJs.',
    'cocktail-hour.jpg'),
  weekly(70, 'sunday-roast', 'The Vicar Sunday Roast', [0], 'Sunday lunch & dinner', null,
    'Seasonal roast, house-made Yorkshire pudding, seasoned veg and red wine jus.',
    'The Vicar Sunday Roast, featuring a seasonal roast, house-made Yorkshire pudding, seasoned veg and red wine jus.',
    'sunday-roast.jpg'),
]

export const FALLBACK_MENUS: SiteMenu[] = [
  { id: 'fb-1', outlet: 'bistro', title: 'Bistro Menu', pdf_url: '/menus/bistro-menu.pdf', sort_order: 10 },
  { id: 'fb-2', outlet: 'rosas', title: "Rosa's Food Menu", pdf_url: '/menus/rosas-food-menu.pdf', sort_order: 20 },
  { id: 'fb-3', outlet: 'rosas', title: "Rosa's Wine List", pdf_url: '/menus/rosas-wine-list.pdf', sort_order: 30 },
  { id: 'fb-4', outlet: 'brunch', title: 'Bottomless Brunch Menu', pdf_url: '/menus/bottomless-brunch-menu.pdf', sort_order: 40 },
]
