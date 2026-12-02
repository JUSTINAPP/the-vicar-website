import 'server-only'
import { FALLBACK_EVENTS, FALLBACK_MENUS, FALLBACK_SETTINGS } from '@/data/fallback'
import { SITE } from './site'
import type { SiteEvent, SiteMenu, SiteSettings } from './types'

// Reads the venue's editable content from Supabase (PostgREST) with the
// public anon key. RLS on these tables only exposes published rows to anon.
// Results are cached and tagged 'site-content'; the dashboard hits
// /api/revalidate after every save so edits appear straight away, and the
// 5-minute revalidate is a safety net.

export const CONTENT_TAG = 'site-content'

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL
const ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY

export const isSupabaseConfigured = Boolean(SUPABASE_URL && ANON_KEY)

async function rest<T>(path: string): Promise<T | null> {
  if (!isSupabaseConfigured) return null
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
      headers: { apikey: ANON_KEY!, Authorization: `Bearer ${ANON_KEY}` },
      next: { revalidate: 300, tags: [CONTENT_TAG] },
    })
    if (!res.ok) {
      console.error(`[content] ${path} -> HTTP ${res.status}`)
      return null
    }
    return (await res.json()) as T
  } catch (err) {
    console.error(`[content] ${path} failed`, err)
    return null
  }
}

const venue = `venue_slug=eq.${SITE.venueSlug}`

export async function getSettings(): Promise<SiteSettings> {
  const rows = await rest<SiteSettings[]>(`site_settings?${venue}&select=*`)
  const row = rows?.[0]
  if (!row) return FALLBACK_SETTINGS
  return {
    ...FALLBACK_SETTINGS,
    ...row,
    hours: Array.isArray(row.hours) && row.hours.length ? row.hours : FALLBACK_SETTINGS.hours,
    venue_hours:
      Array.isArray(row.venue_hours) && row.venue_hours.length ? row.venue_hours : FALLBACK_SETTINGS.venue_hours,
  }
}

export async function getEvents(): Promise<SiteEvent[]> {
  const rows = await rest<SiteEvent[]>(
    `site_events?${venue}&published=eq.true&select=*&order=sort_order.asc,starts_at.asc`
  )
  return rows ?? FALLBACK_EVENTS
}

export async function getEvent(slug: string): Promise<SiteEvent | null> {
  const events = await getEvents()
  return events.find((e) => e.slug === slug) ?? null
}

export async function getMenus(): Promise<SiteMenu[]> {
  const rows = await rest<SiteMenu[]>(`site_menus?${venue}&published=eq.true&select=*&order=sort_order.asc`)
  return rows ?? FALLBACK_MENUS
}

export function menusFor(menus: SiteMenu[], outlet: string) {
  return menus.filter((m) => m.outlet === outlet)
}

// ---------------------------------------------------------------------------
// What's On helpers
// ---------------------------------------------------------------------------

export const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
// Week shown Monday first, the way the venue talks about it
export const WEEK_ORDER = [1, 2, 3, 4, 5, 6, 0]

/** Current date/time parts in Sydney, regardless of server timezone. */
export function sydneyNow() {
  const parts = new Intl.DateTimeFormat('en-AU', {
    timeZone: 'Australia/Sydney',
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date())
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? ''
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'))
  return { day, minutes: Number(get('hour')) * 60 + Number(get('minute')) }
}

export function upcomingEvents(events: SiteEvent[]): SiteEvent[] {
  const now = Date.now()
  return events
    .filter((e) => e.kind === 'event' && e.starts_at && new Date(e.ends_at ?? e.starts_at).getTime() >= now - 6 * 3600_000)
    .sort((a, b) => new Date(a.starts_at!).getTime() - new Date(b.starts_at!).getTime())
}

export function weeklyByDay(events: SiteEvent[]): { day: number; name: string; items: SiteEvent[] }[] {
  const weekly = events.filter((e) => e.kind === 'weekly')
  return WEEK_ORDER.map((day) => ({
    day,
    name: DAY_NAMES[day],
    items: weekly.filter((e) => e.days?.includes(day)),
  }))
}

export function formatEventDate(iso: string): string {
  return new Intl.DateTimeFormat('en-AU', {
    timeZone: 'Australia/Sydney',
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(new Date(iso))
}

/** "On" label for a card: the day for weekly specials, the date for events. */
export function eventWhen(e: SiteEvent): string {
  if (e.kind === 'event' && e.starts_at) return formatEventDate(e.starts_at)
  return daysLabel(e.days ?? [])
}

export function daysLabel(days: number[]): string {
  const set = [...new Set(days)].sort((a, b) => WEEK_ORDER.indexOf(a) - WEEK_ORDER.indexOf(b))
  if (set.length === 0) return ''
  if (set.length === 7) return 'Every day'
  if (set.length === 5 && [1, 2, 3, 4, 5].every((d) => set.includes(d))) return 'Weekdays'
  if (set.length === 2 && set.includes(6) && set.includes(0)) return 'Weekends'
  if (set.length === 1) return `Every ${DAY_NAMES[set[0]]}`
  return set.map((d) => DAY_NAMES[d].slice(0, 3)).join(' · ')
}
