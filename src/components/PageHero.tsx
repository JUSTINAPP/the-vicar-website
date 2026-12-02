import Image from 'next/image'

// Inner-page header: full-bleed photo, dark wash, title inside a thin
// outlined frame (the Dry Dock hero treatment).
export default function PageHero({
  title,
  eyebrow,
  image,
  intro,
  children,
}: {
  title: string
  eyebrow?: string
  image: string
  intro?: string
  children?: React.ReactNode
}) {
  return (
    <section className="relative flex min-h-[62vh] items-end overflow-hidden bg-espresso text-paper md:min-h-[70vh]">
      <Image src={image} alt="" fill priority className="object-cover" sizes="100vw" />
      <div className="absolute inset-0 bg-gradient-to-t from-espresso/85 via-espresso/45 to-espresso/35" />
      <div className="relative mx-auto w-full max-w-[1400px] px-6 pb-14 pt-36 md:px-10 md:pb-20">
        <div className="inline-block border border-paper/70 px-6 py-5 md:px-10 md:py-7">
          {eyebrow && <p className="eyebrow mb-3 text-gold">{eyebrow}</p>}
          <h1 className="display text-[34px] md:text-[64px]">{title}</h1>
        </div>
        {intro && <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-paper/80 md:text-[16px]">{intro}</p>}
        {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  )
}
