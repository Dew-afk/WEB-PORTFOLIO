import { useRef } from 'react'
import { useLocation } from 'react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { sample, blend, toPath, W, H, type Shape } from '../lib/signal'
import { EASE, reduced } from '../lib/motion'

// Toggles for scroll "zones": calls onChange with the element entered last (or null).
// Only the zone entered last may clear itself, so enter/leave order on fast scrolls never matters.
function zones(selector: string, start: string, onChange: (el: HTMLElement | null) => void) {
  let active: HTMLElement | null = null
  document.querySelectorAll<HTMLElement>(selector).forEach((el) =>
    ScrollTrigger.create({
      trigger: el,
      start: `top ${start}`,
      end: `bottom ${start}`,
      onToggle: (self) => {
        if (self.isActive) active = el
        else if (active === el) active = null
        else return
        onChange(active)
      },
    }),
  )
}

// Fixed line at the left edge (desktop). It draws as you scroll and morphs to the shape named by
// the [data-signal] section in view. Also flips the page to "board" colours over [data-board] sections.
export default function SignalLine() {
  const path = useRef<SVGPathElement>(null)
  const { pathname } = useLocation()

  useGSAP(
    () => {
      const root = document.documentElement
      zones('[data-board]', '50%', (el) => root.classList.toggle('is-board', !!el))

      const p = path.current!
      let current = sample('flat')
      p.setAttribute('d', toPath(current))

      if (!reduced()) {
        gsap.fromTo(p, { attr: { 'stroke-dashoffset': 1 } }, { attr: { 'stroke-dashoffset': 0 }, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.4 } })
        const morph = { k: 0 }
        zones('[data-signal]', '55%', (el) => {
          const from = current
          const target = sample((el?.dataset.signal as Shape) ?? 'flat')
          morph.k = 0
          gsap.to(morph, {
            k: 1,
            duration: 0.9,
            ease: EASE,
            overwrite: true,
            onUpdate: () => {
              current = blend(from, target, morph.k)
              p.setAttribute('d', toPath(current))
            },
          })
        })
      }
      return () => root.classList.remove('is-board')
    },
    { dependencies: [pathname], revertOnUpdate: true },
  )

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none fixed inset-y-0 left-4 z-40 hidden h-svh w-6 lg:block xl:left-8"
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="none"
    >
      <path
        ref={path}
        fill="none"
        stroke="var(--color-signal)"
        strokeWidth="1.25"
        vectorEffect="non-scaling-stroke"
        pathLength={1}
        strokeDasharray="1 1"
      />
    </svg>
  )
}
