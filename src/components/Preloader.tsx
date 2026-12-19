import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { finishIntro, reduced } from '../lib/motion'
import { sample, toPath } from '../lib/signal'

// First visit only (≤1.2s): a flat line draws across, becomes a sine wave, then the screen wipes up.
// The signal samples run vertically, so the SVG is rotated to make the line horizontal.
const KEY = 'drc-intro-seen'

export default function Preloader() {
  const [show, setShow] = useState(() => !localStorage.getItem(KEY) && !reduced())
  const root = useRef<HTMLDivElement>(null)
  const path = useRef<SVGPathElement>(null)

  useGSAP(() => {
    if (!show) return finishIntro()
    localStorage.setItem(KEY, '1')
    const flat = toPath(sample('flat'))
    const sine = sample('sine')
    const p = path.current!
    p.setAttribute('d', flat)
    const k = { v: 0 }
    gsap
      .timeline({ onComplete: () => setShow(false) })
      .fromTo(p, { attr: { 'stroke-dashoffset': 1 } }, { attr: { 'stroke-dashoffset': 0 }, duration: 0.4, ease: 'power2.inOut' })
      .to(k, { v: 1, duration: 0.35, ease: 'power2.inOut', onUpdate: () => p.setAttribute('d', toPath(sine.map((x) => 12 + (x - 12) * k.v))) })
      .to(root.current, { yPercent: -100, duration: 0.45, ease: 'power2.inOut' })
      .add(finishIntro, '-=0.3')
  }, [])

  if (!show) return null
  return (
    <div ref={root} className="fixed inset-0 z-[80] grid place-items-center bg-ink" aria-hidden="true">
      <svg viewBox="0 0 24 1000" preserveAspectRatio="none" className="h-[80vw] w-10 rotate-90">
        <path ref={path} fill="none" stroke="#FF4F1F" strokeWidth="1.5" vectorEffect="non-scaling-stroke" pathLength={1} strokeDasharray="1 1" />
      </svg>
    </div>
  )
}
