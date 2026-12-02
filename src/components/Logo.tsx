import Image from 'next/image'

// The Vicar's outlined wordmark (white or black PNG from the brand files,
// downloaded into /public by `npm run pull-assets`).
export default function Logo({
  variant = 'white',
  className = '',
  priority = false,
}: {
  variant?: 'white' | 'black'
  className?: string
  priority?: boolean
}) {
  return (
    <Image
      src={`/images/brand/vicar-logo-${variant}.png`}
      alt="The Vicar"
      width={2109}
      height={695}
      priority={priority}
      className={`w-auto ${className}`}
    />
  )
}
