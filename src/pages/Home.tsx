import { useRef, useState } from 'react'
import { Link } from 'react-router'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import { profile, highlights, projects, filters, experience, skills, training } from '../data/projects'
import { DUR, EASE, STAGGER, intro, reduced, revealAll, scrollToId } from '../lib/motion'
import Media from '../components/Media'
import Stat from '../components/Stat'
import Featured from '../components/Featured'
import ProjectCard, { Links } from '../components/ProjectCard'
import Marquee from '../components/Marquee'

const pad = 'px-5 md:px-10 lg:pl-20'
const shell = `mx-auto max-w-[1440px] ${pad}`

function Heading({ n, label, children, id }: { n: string; label: string; children: React.ReactNode; id?: string }) {
  return (
    <div className="grid gap-4 border-t rule pt-4 md:grid-cols-12">
      <p className="label md:col-span-3" data-label>
        {n} / {label}
      </p>
      <h2 id={id} className="display text-5xl md:col-span-9 md:text-8xl" data-split>
        {children}
      </h2>
    </div>
  )
}

export default function Home() {
  const scope = useRef<HTMLDivElement>(null)
  useGSAP(() => revealAll(scope.current!), { scope })

  return (
    <div ref={scope}>
      <Hero />

      <section aria-label="Highlights" data-signal="pulse" className={`${shell} grid grid-cols-2 gap-x-6 gap-y-10 py-20 md:grid-cols-4 md:py-28`}>
        {highlights.map((s) => (
          <Stat key={s.label} s={s} />
        ))}
      </section>

      <section id="projects" aria-labelledby="projects-h" className="pt-10">
        <div className={shell}>
          <Heading n="01" label="Projects" id="projects-h">
            Selected <em>work</em>
          </Heading>
        </div>
        <div className="mt-16" data-signal="circuit">
          <Featured />
        </div>
        <Bench />
        <AllProjects />
      </section>

      <Marquee />
      <Experience />
      <Skills />
      <Training />
      <About />
      <Contact />
    </div>
  )
}

function Hero() {
  const root = useRef<HTMLElement>(null)
  useGSAP(
    (_, contextSafe) => {
      if (reduced()) return
      const name = root.current!.querySelector('h1')!
      const split = SplitText.create(name, { type: 'lines', mask: 'lines' })
      const media = root.current!.querySelector('[data-hero-media]')!
      gsap.set(split.lines, { yPercent: 110 })
      gsap.set('[data-hero-in]', { opacity: 0, y: 16 })
      gsap.set(media, { scale: 1.15, opacity: 0 })
      intro.then(
        contextSafe!(() =>
        gsap
          .timeline({ defaults: { ease: EASE, duration: DUR.reveal } })
          .to(split.lines, { yPercent: 0, stagger: STAGGER * 2 })
          .to(media, { scale: 1, opacity: 1, duration: DUR.page }, 0.1)
          .to('[data-hero-in]', { opacity: 1, y: 0, stagger: STAGGER }, 0.3),
        ),
      )
      // hero image drifts slower than the page
      gsap.to(media, { yPercent: 12, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
    },
    { scope: root },
  )

  return (
    <section ref={root} aria-label="Intro" data-signal="flat" className={`${shell} grid min-h-[calc(100svh-4rem)] gap-10 pt-10 pb-16 lg:grid-cols-12 lg:items-end`}>
      <div className="lg:col-span-8">
        <p className="label" data-hero-in>
          00 / Embedded Systems &amp; AI Engineer
        </p>
        <h1 className="display mt-6 text-[19vw] leading-[0.85] lg:text-[11vw]">
          Dewey Raven <em>Cabahug</em>
        </h1>
        <p className="mt-8 max-w-[40ch] text-xl md:text-2xl" data-hero-in>
          <strong className="font-medium">{profile.title}.</strong> {profile.pitch}
        </p>
        <p className="label mt-5" data-hero-in>
          {profile.meta}
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3" data-hero-in>
          <a href="#projects" onClick={(e) => (e.preventDefault(), scrollToId('projects'))} className="btn btn-signal" data-magnetic>
            View projects ↓
          </a>
          <a href={profile.resume} download className="btn" data-magnetic>
            Download resume
          </a>
          <ul className="ml-2 flex gap-5">
            <li><a className="label link !text-[var(--fg)]" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub (opens in new tab)">GitHub</a></li>
            <li><a className="label link !text-[var(--fg)]" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn (opens in new tab)">LinkedIn</a></li>
            <li><a className="label link !text-[var(--fg)]" href={`mailto:${profile.email}`} aria-label={`Email ${profile.email}`}>Email</a></li>
          </ul>
        </div>
      </div>
      <div className="lg:col-span-4 lg:self-stretch">
        <div className="relative h-full min-h-[50svh] overflow-hidden bg-board">
          <div data-hero-media className="absolute inset-0">
            <Media src={profile.heroMedia} alt="Talkhimik sensor glove: flex sensors on each finger wired to a XIAO ESP32-S3 on a custom PCB" fit="contain" eager className="h-full w-full p-6" />
          </div>
          <p className="label absolute bottom-3 left-3 !text-[#9ea39c]">Fig. 01 — Talkhimik glove</p>
        </div>
      </div>
    </section>
  )
}

// Hardware on paper → board: the pedals section darkens the page while in view.
function Bench() {
  const pedals = projects.filter((p) => p.tags.includes('Audio Electronics'))
  return (
    <div data-board data-signal="sine" className="mt-24 py-24 md:py-32">
      <div className={shell}>
        <Heading n="02" label="On the bench">
          Pedals that make guitars <em>louder</em>
        </Heading>
        <div className="mt-16 grid gap-12 md:grid-cols-12">
          {pedals.map((p, i) => (
            <article key={p.slug} className={i ? 'md:col-span-5 md:col-start-8 md:mt-40' : 'md:col-span-6'}>
              <div data-clip className="overflow-hidden">
                <Media src={p.video ?? p.thumb} video={!!p.video} poster={p.video ? p.thumb : undefined} alt={`${p.title} demo`} className="aspect-[4/5] w-full" />
              </div>
              <h3 className="display mt-5 text-4xl">{p.title}</h3>
              <p className="mt-2 muted">{p.oneLiner}</p>
              <Links p={p} className="mt-4" />
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

function AllProjects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>('All')
  const main = projects.filter((p) => !p.side)
  const shown = filter === 'All' ? main : main.filter((p) => p.tags.includes(filter))
  const side = projects.filter((p) => p.side)

  return (
    <div className={`${shell} py-24`}>
      <div className="grid gap-6 border-t rule pt-4 md:grid-cols-12">
        <h3 className="label md:col-span-3">All projects · {shown.length}</h3>
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2 md:col-span-9">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              aria-pressed={filter === f}
              className={`tag cursor-pointer transition-colors duration-[400ms] ${filter === f ? '!border-signal bg-signal text-ink' : 'hover:border-[var(--fg)]'}`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-12 grid gap-x-8 gap-y-16 md:grid-cols-2 lg:grid-cols-12">
        {shown.map((p, i) => (
          // asymmetric rhythm: wide, narrow, offset
          <div key={p.slug} className={['lg:col-span-7', 'lg:col-span-5 lg:mt-32', 'lg:col-span-5 lg:col-start-2', 'lg:col-span-6 lg:col-start-7 lg:mt-16'][i % 4]}>
            <ProjectCard p={p} index={i} />
          </div>
        ))}
      </div>
      {side.length > 0 && (
        <div className="mt-24 grid gap-6 md:grid-cols-12">
          <p className="label md:col-span-3">Side projects</p>
          <ul className="md:col-span-9">
            {side.map((p) => (
              <li key={p.slug} className="flex flex-wrap items-baseline justify-between gap-4 border-t rule py-5">
                <Link to={`/projects/${p.slug}`} viewTransition className="display link text-3xl">{p.title}</Link>
                <span className="muted text-sm">{p.oneLiner}</span>
                <span className="label">{p.date}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

function Experience() {
  const [ojt, ...rest] = experience
  return (
    <section id="experience" aria-labelledby="exp-h" className={`${shell} py-28`}>
      <Heading n="03" label="Experience" id="exp-h">
        Where I've <em>worked</em>
      </Heading>
      <ol className="mt-16 md:ml-[25%]">
        <li className="relative border-l rule pb-14 pl-8">
          <span className="absolute top-2 -left-[5px] size-[9px] bg-signal" aria-hidden="true" />
          <p className="label">{ojt.when} · {ojt.where}</p>
          <h3 className="display mt-2 text-4xl">{ojt.title}</h3>
          <p className="mt-1 text-lg">{ojt.org} <span className="muted">— {ojt.note}</span></p>
          <ul className="mt-5 max-w-[62ch] list-['—_'] space-y-2 pl-5" data-fade>
            {ojt.bullets.map((b) => <li key={b}>{b}</li>)}
          </ul>
          <Link to={ojt.link} viewTransition className="label link mt-4 inline-block !text-[var(--fg)]">Pinyabangan case study →</Link>
          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-5">
            {ojt.photos.map((src, i) => (
              <div key={src} data-clip className="overflow-hidden">
                <Media src={src} alt={['Wiring the scale enclosure at Cubeworks', 'Intern orientation talk', 'Team soldering the controller boxes', 'Hackathon night with the team', 'Soldering with fellow interns'][i]} className="aspect-square w-full" />
              </div>
            ))}
          </div>
        </li>
        {rest.map((e) => (
          <li key={e.title} className="relative border-l rule pb-10 pl-8">
            <span className="absolute top-2 -left-[5px] size-[9px] border border-[var(--fg)] bg-[var(--bg)]" aria-hidden="true" />
            {e.when && <p className="label">{e.when}</p>}
            <h3 className="display mt-1 text-3xl">{e.title}</h3>
            <p className="muted">
              {'link' in e ? <Link to={e.link} viewTransition className="link">{e.org}</Link> : e.org}
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}

function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-h" data-signal="circuit" className={`${shell} py-28`}>
      <Heading n="04" label="Skills" id="skills-h">
        What I <em>use</em>
      </Heading>
      <dl className="mt-16 grid gap-y-10 md:grid-cols-12">
        {skills.map((g) => (
          <div key={g.group} className="grid gap-3 border-t rule pt-4 md:col-span-9 md:col-start-4 md:grid-cols-9" data-fade>
            <dt className="label md:col-span-3">{g.group}</dt>
            <dd className="flex flex-wrap gap-x-4 gap-y-1 text-lg md:col-span-6">
              {g.items.map((s, i) => (
                <span key={s}>{s}{i < g.items.length - 1 && <span className="ml-4 text-signal" aria-hidden="true">/</span>}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  )
}

function Training() {
  return (
    <section aria-labelledby="train-h" className={`${shell} pb-28`}>
      <div className="grid gap-6 border-t rule pt-4 md:grid-cols-12">
        <h2 id="train-h" className="label md:col-span-3">05 / Training &amp; seminars</h2>
        <ul className="grid gap-x-10 gap-y-5 md:col-span-9 md:grid-cols-2">
          {training.map((t) => (
            <li key={t.what} data-fade>
              <p>{t.what}</p>
              <p className="label mt-1">{t.who}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function About() {
  return (
    <section id="about" aria-labelledby="about-h" className={`${shell} grid gap-10 py-28 md:grid-cols-12`}>
      <div className="md:col-span-4">
        <div data-clip className="overflow-hidden">
          <Media src={profile.photo} alt="Dewey Raven Cabahug" className="aspect-[3/4] w-full" />
        </div>
      </div>
      <div className="md:col-span-7 md:col-start-6">
        <p className="label" data-label>06 / About</p>
        <h2 id="about-h" className="sr-only">About</h2>
        <p className="display mt-6 text-4xl md:text-6xl" data-split>
          {profile.about[0]}
        </p>
        <div className="mt-8 max-w-[52ch] space-y-3 text-lg muted" data-fade>
          {profile.about.slice(1).map((s) => <p key={s}>{s}</p>)}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-h" data-signal="pulse" className={`${shell} py-28`}>
      <Heading n="07" label="Contact" id="contact-h">
        Let's build <em>something.</em>
      </Heading>
      <div className="mt-12 flex flex-wrap gap-3 md:ml-[25%]">
        <a href={`mailto:${profile.email}`} className="btn btn-signal" data-magnetic>Email me →</a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" className="btn" data-magnetic>LinkedIn ↗</a>
        <a href={profile.github} target="_blank" rel="noreferrer" className="btn" data-magnetic>GitHub ↗</a>
      </div>
    </section>
  )
}
