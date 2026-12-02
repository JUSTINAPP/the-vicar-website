import { SITE, fullAddress } from '@/lib/site'
import { sydneyNow } from '@/lib/content'
import type { VenueDayHours } from '@/lib/types'

function fmt(hhmm: string) {
  const [h, m] = hhmm.split(':').map(Number)
  if (h === 24 || h === 0) return 'midnight'
  const suffix = h >= 12 ? 'pm' : 'am'
  const h12 = h % 12 === 0 ? 12 : h % 12
  return m ? `${h12}:${String(m).padStart(2, '0')}${suffix}` : `${h12}${suffix}`
}
const toMin = (hhmm: string) => {
  const [h, m] = hhmm.split(':').map(Number)
  return h * 60 + m
}

// Info strip under the hero: open now / today's hours, address, phone.
export default function OpenToday({ venueHours }: { venueHours: VenueDayHours[] }) {
  const { day, minutes } = sydneyNow()
  const today = venueHours.find((h) => h.day === day)
  const open = today ? minutes >= toMin(today.open) && minutes < toMin(today.close) : false

  return (
    <div className="border-b border-ink/10 bg-cream">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-3 px-6 py-4 text-[13px] text-ink-soft md:flex-row md:items-center md:justify-between md:px-10">
        <p className="flex items-center gap-2.5">
          <span className={`h-2 w-2 rounded-full ${open ? 'animate-pulse-dot bg-[#4f7a3a]' : 'bg-ink-soft/40'}`} />
          <span className="eyebrow text-ink">{open ? 'Open now' : 'Closed now'}</span>
          {today && (
            <span>
              Today {fmt(today.open)} – {fmt(today.close)}
            </span>
          )}
        </p>
        <p className="flex flex-wrap gap-x-6 gap-y-1">
          <a href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
            {fullAddress}
          </a>
          <a href={SITE.phoneHref} className="hover:text-ink">
            {SITE.phone}
          </a>
        </p>
      </div>
    </div>
  )
}
