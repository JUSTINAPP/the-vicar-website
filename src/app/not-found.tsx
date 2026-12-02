import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="grain flex min-h-[80vh] items-center justify-center bg-espresso px-6 pt-24 text-center text-paper">
      <div>
        <p className="eyebrow text-gold">404</p>
        <h1 className="display mt-4 text-[32px] md:text-[52px]">Wrong turn</h1>
        <p className="mt-6 text-paper/70">That page isn&apos;t here any more. Let&apos;s get you back to the bar.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className="btn btn-gold">
            Home
          </Link>
          <Link href="/whats-on" className="btn btn-light">
            What&apos;s on
          </Link>
        </div>
      </div>
    </section>
  )
}
