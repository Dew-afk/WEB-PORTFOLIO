import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { marquee } from '../data/projects'
import { reduced } from '../lib/motion'

// Infinite stack ticker. Scroll velocity speeds it up and skews it.
export default function Marquee() {
  const row = useRef<HTMLDivElement>(null)

  useGSAP(() => {
    if (reduced()) return
    const loop = gsap.to(row.current, { xPercent: -50, duration: 40, ease: 'none', repeat: -1 })
    const skew = gsap.quickTo(row.current, 'skewX', { duration: 0.5, ease: 'power3' })
    ScrollTrigger.create({
      onUpdate: (self) => {
        const v = self.getVelocity()
        gsap.to(loop, { timeScale: 1 + Math.min(Math.abs(v) / 400, 5), duration: 0.3, overwrite: true })
        gsap.to(loop, { timeScale: 1, duration: 1, delay: 0.3 })
        skew(gsap.utils.clamp(-8, 8, v / -300))
      },
    })
  })

  const items = [...marquee, ...marquee]
  return (
    <div className="overflow-hidden border-y rule py-6" aria-label="Tech stack">
      <div ref={row} className="flex w-max gap-10 whitespace-nowrap">
        {items.map((t, i) => (
          <span key={i} aria-hidden={i >= marquee.length} className="display flex items-center gap-10 text-5xl md:text-7xl">
            {t} <span className="text-signal text-3xl">✕</span>
          </span>
        ))}
      </div>
    </div>
  )
}
