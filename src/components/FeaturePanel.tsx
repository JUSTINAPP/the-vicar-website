import Image from 'next/image'
import Reveal from './Reveal'

const TONES = {
  espresso: 'bg-espresso text-paper',
  umber: 'bg-umber text-paper',
  olive: 'bg-olive text-paper',
  rosa: 'bg-rosa text-paper',
  cream: 'bg-cream text-ink',
  sand: 'bg-sand text-ink',
} as const

export type Tone = keyof typeof TONES

// Half photo, half textured colour block. Alternate `reverse` down the page
// to build the Dry Dock checkerboard.
export default function FeaturePanel({
  id,
  image,
  imageAlt = '',
  eyebrow,
  title,
  children,
  actions,
  tone = 'espresso',
  reverse = false,
  logo,
}: {
  id?: string
  image: string
  imageAlt?: string
  eyebrow?: string
  title: string
  children: React.ReactNode
  actions?: React.ReactNode
  tone?: Tone
  reverse?: boolean
  logo?: React.ReactNode
}) {
  const light = tone === 'cream' || tone === 'sand'
  return (
    <section id={id} className="grid md:grid-cols-2">
      <div className={`relative min-h-[320px] md:min-h-[560px] ${reverse ? 'md:order-2' : ''}`}>
        <Image src={image} alt={imageAlt} fill className="object-cover" sizes="(min-width: 768px) 50vw, 100vw" />
      </div>
      <div className={`grain flex items-center ${TONES[tone]}`}>
        <Reveal className="w-full max-w-[560px] px-7 py-14 md:px-14 md:py-20 lg:px-20">
          {logo}
          {eyebrow && <p className={`eyebrow mb-4 ${light ? 'text-rosa' : 'text-gold'}`}>{eyebrow}</p>}
          <h2 className="display text-[28px] md:text-[42px]">{title}</h2>
          <div className={`prose-vicar mt-6 text-[15px] leading-[1.75] ${light ? 'text-ink-soft' : 'text-paper/75'}`}>
            {children}
          </div>
          {actions && <div className="mt-8 flex flex-wrap gap-3">{actions}</div>}
        </Reveal>
      </div>
    </section>
  )
}
