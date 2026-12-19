import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, SplitText)

// One set of motion tokens for the whole site.
export const EASE = 'expo.out'
export const EASE_PAGE = 'power2.inOut'
export const DUR = { reveal: 0.9, page: 1.2, hover: 0.4 }
export const STAGGER = 0.06

export const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
export const finePointer = () => window.matchMedia('(pointer: fine)').matches

// Hero waits for the preloader. Resolved by the preloader (or immediately when it is skipped).
let done!: () => void
export const intro = new Promise<void>((r) => (done = r))
export const finishIntro = () => done()

export let lenis: Lenis | null = null

export function startLenis() {
  if (reduced()) return () => {}
  lenis = new Lenis({ lerp: 0.09, smoothWheel: true }) // touch keeps native scroll (syncTouch off)
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (t: number) => lenis?.raf(t * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return () => {
    gsap.ticker.remove(tick)
    lenis?.destroy()
    lenis = null
  }
}

export const scrollToTop = () => (lenis ? lenis.scrollTo(0, { immediate: true }) : window.scrollTo(0, 0))

// instant: used after a route change, when the page just re-rendered and Lenis must re-measure first
export function scrollToId(id: string, instant = false) {
  const el = document.getElementById(id)
  if (!el) return
  if (lenis) {
    if (instant) lenis.resize()
    lenis.scrollTo(el, { offset: -64, immediate: instant, force: true })
  } else el.scrollIntoView({ behavior: instant || reduced() ? 'auto' : 'smooth' })
}

/**
 * Wires every declarative reveal inside `scope`:
 *  [data-split]  heading: masked line slide
 *  [data-label]  mono label: fades in 0.15s after its heading
 *  [data-fade]   body copy: simple fade-up
 *  [data-clip]   image: clip-path wipe from the bottom
 *  [data-count]  number: counts up once (data-to, data-decimals, data-prefix, data-suffix)
 * Call inside useGSAP so everything is reverted on unmount (route change).
 */
export function revealAll(scope: Element) {
  const q = <T extends Element = HTMLElement>(s: string) => Array.from(scope.querySelectorAll<T & Element>(s)) as T[]
  // No `once`: a once-trigger kills itself mid-refresh when a route lands scrolled past it, which
  // shrinks ScrollTrigger's list and crashes the next create(). Default toggleActions already play only once.
  const st = (el: Element) => ({ trigger: el, start: 'top 88%' })

  if (reduced()) {
    q('[data-split],[data-label],[data-fade],[data-clip]').forEach((el) =>
      gsap.from(el, { opacity: 0, duration: 0.5, scrollTrigger: st(el) }),
    )
    q('[data-count]').forEach(setFinal)
    return
  }

  q('[data-split]').forEach((el) => {
    SplitText.create(el, {
      type: 'lines',
      mask: 'lines',
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, { yPercent: 110, duration: DUR.reveal, ease: EASE, stagger: STAGGER, scrollTrigger: st(el) }),
    })
  })
  q('[data-label]').forEach((el) =>
    gsap.from(el, { opacity: 0, y: 6, duration: DUR.reveal, delay: 0.15, ease: EASE, scrollTrigger: st(el) }),
  )
  q('[data-fade]').forEach((el) =>
    gsap.from(el, { opacity: 0, y: 24, duration: DUR.reveal, ease: EASE, scrollTrigger: st(el) }),
  )
  q('[data-clip]').forEach((el) => clipReveal(el))
  q('[data-count]').forEach((el) => {
    const to = Number(el.dataset.to)
    const obj = { v: 0 }
    gsap.to(obj, {
      v: to,
      duration: 1.6,
      ease: EASE,
      scrollTrigger: st(el),
      onUpdate: () => (el.textContent = fmt(el, obj.v)),
    })
    el.textContent = fmt(el, 0)
  })
}

export function clipReveal(el: Element, extra: ScrollTrigger.Vars = {}) {
  const img = el.querySelector('img,video')
  const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', ...extra } })
  tl.fromTo(el, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: DUR.reveal * 1.3, ease: EASE })
  if (img) tl.from(img, { scale: 1.2, duration: DUR.reveal * 1.6, ease: EASE }, 0)
  return tl
}

const fmt = (el: HTMLElement, v: number) =>
  (el.dataset.prefix ?? '') +
  v.toLocaleString('en-US', { minimumFractionDigits: Number(el.dataset.decimals ?? 0), maximumFractionDigits: Number(el.dataset.decimals ?? 0) }) +
  (el.dataset.suffix ?? '')

const setFinal = (el: HTMLElement) => (el.textContent = fmt(el, Number(el.dataset.to)))
