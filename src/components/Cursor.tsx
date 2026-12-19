import { useRef, useState } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { DUR, finePointer, reduced } from '../lib/motion'

// Desktop only: a dot that grows into a label over [data-cursor] elements; [data-magnetic] buttons lean toward it.
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState('')
  const [on] = useState(() => finePointer() && !reduced())

  useGSAP(() => {
    if (!on) return
    const el = dot.current!
    const x = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3' })
    const y = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3' })

    const move = (e: PointerEvent) => {
      el.style.opacity = "1" // hidden until the pointer first moves, so it never sits in the corner
      x(e.clientX)
      y(e.clientY)
      const t = e.target as Element
      const hit = t.closest<HTMLElement>('[data-cursor]')
      const text = hit?.dataset.cursor ?? ''
      setLabel(text)
      gsap.to(el, { scale: text ? 1 : 0.18, duration: DUR.hover, ease: 'expo.out', overwrite: 'auto' })

      const mag = t.closest<HTMLElement>('[data-magnetic]')
      document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((m) => {
        if (m === mag) {
          const r = m.getBoundingClientRect()
          gsap.to(m, { x: (e.clientX - r.left - r.width / 2) * 0.25, y: (e.clientY - r.top - r.height / 2) * 0.35, duration: DUR.hover, ease: 'power3' })
        } else if (gsap.getProperty(m, 'x') !== 0) gsap.to(m, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1,0.5)' })
      })
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [on])

  if (!on) return null
  return (
    <div
      ref={dot}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[70] opacity-0 -mt-10 -ml-10 grid size-20 scale-[0.18] place-items-center rounded-full bg-signal"
    >
      <span className="font-mono text-[0.7rem] tracking-[0.08em] text-ink uppercase">{label}</span>
    </div>
  )
}
