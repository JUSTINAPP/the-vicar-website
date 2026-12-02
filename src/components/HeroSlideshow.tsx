'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'

// Crossfading Ken Burns slideshow (carried over from Volpino).
export default function HeroSlideshow({ slides, interval = 6000 }: { slides: string[]; interval?: number }) {
  const [current, setCurrent] = useState(0)
  const [prev, setPrev] = useState<number | null>(null)
  // Only the incoming slide's key changes, so its zoom restarts while the
  // outgoing slide holds its final scale through the crossfade.
  const [animKeys, setAnimKeys] = useState<number[]>(() => slides.map((_, i) => i))

  useEffect(() => {
    if (slides.length < 2) return
    const timer = setInterval(() => {
      setCurrent((cur) => {
        const next = (cur + 1) % slides.length
        setPrev(cur)
        setAnimKeys((keys) => {
          const updated = [...keys]
          updated[next] = updated[next] + slides.length
          return updated
        })
        return next
      })
    }, interval)
    return () => clearInterval(timer)
  }, [slides.length, interval])

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
      {slides.map((src, i) => (
        <div
          key={src}
          className={`absolute inset-0 transition-opacity duration-[1400ms] ease-in-out ${
            i === current ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div key={animKeys[i]} className={`absolute inset-0 ${i === current || i === prev ? 'animate-kenburns' : ''}`}>
            <Image src={src} alt="" fill priority={i === 0} className="object-cover" sizes="100vw" />
          </div>
        </div>
      ))}
    </div>
  )
}
