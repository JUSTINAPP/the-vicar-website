export type EventKind = 'weekly' | 'event'

export interface SiteEvent {
  id: string
  kind: EventKind
  title: string
  slug: string
  days: number[] // weekly: days it runs, 0 = Sunday
  starts_at: string | null
  ends_at: string | null
  time_label: string | null
  price_label: string | null
  summary: string | null
  body: string | null
  image_url: string | null
  cta_label: string | null
  cta_url: string | null
  featured: boolean
  sort_order: number
}

export interface SiteMenu {
  id: string
  outlet: string
  title: string
  pdf_url: string
  sort_order: number
}

export interface HoursBlock {
  label: string
  lines: string[]
}

export interface VenueDayHours {
  day: number // 0 = Sunday
  open: string // "10:00"
  close: string // "24:00"
}

export interface SiteSettings {
  announcement_enabled: boolean
  announcement_text: string | null
  announcement_url: string | null
  booking_url: string | null
  hours: HoursBlock[]
  venue_hours: VenueDayHours[]
}
