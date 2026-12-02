import Link from 'next/link'
import type { SiteSettings } from '@/lib/types'

// Thin bar above the header, switched on/off from the dashboard.
export default function AnnouncementBar({ settings }: { settings: SiteSettings }) {
  if (!settings.announcement_enabled || !settings.announcement_text) return null
  const text = <span className="eyebrow !tracking-[0.16em]">{settings.announcement_text}</span>
  const url = settings.announcement_url

  return (
    <div className="bg-gold px-4 py-2 text-center text-espresso">
      {url ? (
        url.startsWith('/') ? (
          <Link href={url} className="hover:underline">
            {text} <span aria-hidden>→</span>
          </Link>
        ) : (
          <a href={url} target="_blank" rel="noopener noreferrer" className="hover:underline">
            {text} <span aria-hidden>→</span>
          </a>
        )
      ) : (
        text
      )}
    </div>
  )
}
