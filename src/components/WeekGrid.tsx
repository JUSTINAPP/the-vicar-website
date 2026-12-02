import Link from 'next/link'
import { sydneyNow, weeklyByDay } from '@/lib/content'
import type { SiteEvent } from '@/lib/types'

// "The week at The Vicar": one column per day, today highlighted.
export default function WeekGrid({ events, dark = false }: { events: SiteEvent[]; dark?: boolean }) {
  const days = weeklyByDay(events)
  const today = sydneyNow().day
  const border = dark ? 'border-paper/15' : 'border-ink/15'

  return (
    <div className={`grid border-l border-t ${border} sm:grid-cols-2 lg:grid-cols-7`}>
      {days.map(({ day, name, items }) => {
        const isToday = day === today
        return (
          <div
            key={day}
            className={`border-b border-r ${border} p-5 ${
              isToday ? (dark ? 'bg-paper/[0.06]' : 'bg-cream') : ''
            }`}
          >
            <div className="mb-4 flex items-center justify-between">
              <p className="eyebrow">{name}</p>
              {isToday && <span className={`eyebrow ${dark ? 'text-gold' : 'text-rosa'}`}>Today</span>}
            </div>
            {items.length === 0 ? (
              <p className={`text-[13px] ${dark ? 'text-paper/40' : 'text-ink-soft/70'}`}>Bistro open all day</p>
            ) : (
              <ul className="space-y-4">
                {items.map((e) => (
                  <li key={e.id}>
                    <Link href={`/whats-on/${e.slug}`} className="group block">
                      <span className="block text-[14px] font-medium leading-snug group-hover:underline">{e.title}</span>
                      {(e.price_label || e.time_label) && (
                        <span className={`mt-1 block text-[12.5px] leading-snug ${dark ? 'text-paper/55' : 'text-ink-soft'}`}>
                          {[e.price_label, e.time_label].filter(Boolean).join(' · ')}
                        </span>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )
      })}
    </div>
  )
}
