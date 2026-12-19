import { useRef } from 'react'
import { Link, useViewTransitionState } from 'react-router'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { projects, type Project } from '../data/projects'
import { clipReveal, reduced } from '../lib/motion'
import Media from './Media'
import { Links } from './ProjectCard'

// Desktop: 3 panels pinned and scrolled horizontally. Mobile / reduced motion: a vertical stack.
export default function Featured() {
  const wrap = useRef<HTMLDivElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const featured = projects.filter((p) => p.featured)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add({ desktop: '(min-width: 1024px)', mobile: '(max-width: 1023px)' }, (ctx) => {
        const panels = gsap.utils.toArray<HTMLElement>('[data-panel-media]')
        if (ctx.conditions!.mobile || reduced()) {
          if (!reduced()) panels.forEach((el) => clipReveal(el))
          return
        }
        const t = track.current!
        const scroll = gsap.to(t, {
          x: () => -(t.scrollWidth - window.innerWidth),
          ease: 'none',
          scrollTrigger: { trigger: wrap.current, pin: true, scrub: 1, end: () => `+=${t.scrollWidth - window.innerWidth}`, invalidateOnRefresh: true },
        })
        panels.forEach((el) => {
          clipReveal(el, { containerAnimation: scroll, start: 'left 85%' })
          const img = el.querySelector('img,video')
          if (img) gsap.fromTo(img, { xPercent: -6 }, { xPercent: 6, ease: 'none', scrollTrigger: { trigger: el, containerAnimation: scroll, start: 'left right', end: 'right left', scrub: true } })
        })
      })
    },
    { scope: wrap },
  )

  return (
    <div ref={wrap} className="overflow-hidden">
      <div ref={track} className="flex flex-col gap-20 lg:h-svh lg:w-max lg:flex-row lg:items-center lg:gap-0">
        {featured.map((p, i) => (
          <Panel key={p.slug} p={p} i={i} />
        ))}
      </div>
    </div>
  )
}

function Panel({ p, i }: { p: Project; i: number }) {
  const to = `/projects/${p.slug}`
  const morphing = useViewTransitionState(to)
  const dark = p.board
  return (
    <article
      className={`grid gap-6 px-5 md:px-10 lg:h-svh lg:w-[88vw] lg:grid-cols-12 lg:content-center lg:gap-8 lg:pr-[6vw] lg:pl-20 ${dark ? 'bg-board py-16 text-[#ece9e1] lg:py-0' : ''}`}
    >
      <div className="lg:col-span-7">
        <Link to={to} viewTransition data-cursor="View" aria-label={`${p.title} case study`} className="block">
          <div data-panel-media className={`overflow-hidden ${dark ? 'bg-[#1a221d]' : ''}`}>
            <Media
              src={p.thumb}
              alt={p.title}
              fit={dark ? 'contain' : 'cover'}
              className="aspect-[4/3] w-full scale-[1.12] lg:aspect-auto lg:h-[68svh]"
              style={{ viewTransitionName: morphing ? 'project-hero' : undefined }}
            />
          </div>
        </Link>
      </div>
      <div className="flex flex-col justify-end lg:col-span-5">
        <p className={`label ${dark ? '!text-[#9ea39c]' : ''}`}>
          Featured {String(i + 1).padStart(2, '0')} / 03 · {p.date}
        </p>
        <h3 className="display mt-3 text-6xl md:text-8xl">{p.title}</h3>
        <p className="mt-4 max-w-[42ch] text-lg">{p.oneLiner}</p>
        <p className={`label mt-4 ${dark ? '!text-[#9ea39c]' : ''}`}>{p.role}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {p.tech.slice(0, 6).map((t) => (
            <li key={t} className={`tag ${dark ? '!border-white/20' : ''}`}>{t}</li>
          ))}
        </ul>
        <div className={dark ? '[&_a]:!text-[#ece9e1]' : ''}>
          <Links p={p} className="mt-6" />
        </div>
      </div>
    </article>
  )
}
