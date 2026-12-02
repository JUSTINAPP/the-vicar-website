import type { MetadataRoute } from 'next'
import { getEvents } from '@/lib/content'
import { SITE } from '@/lib/site'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages: [string, number][] = [
    ['/', 1],
    ['/whats-on', 0.9],
    ['/eat-drink', 0.9],
    ['/functions', 0.8],
    ['/bookings', 0.8],
    ['/bottle-shop', 0.6],
    ['/about', 0.6],
    ['/contact', 0.6],
    ['/faqs', 0.5],
    ['/careers', 0.4],
  ]
  const events = await getEvents()
  return [
    ...pages.map(([path, priority]) => ({ url: `${SITE.url}${path}`, lastModified: new Date(), priority })),
    ...events.map((e) => ({ url: `${SITE.url}/whats-on/${e.slug}`, lastModified: new Date(), priority: 0.6 })),
  ]
}
