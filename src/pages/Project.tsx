import { useEffect, useRef } from 'react'
import { Link, useParams } from 'react-router'
import { useGSAP } from '@gsap/react'
import { projects } from '../data/projects'
import { revealAll } from '../lib/motion'
import Media from '../components/Media'
import Stat from '../components/Stat'
import Flow from '../components/Flow'

const shell = 'mx-auto max-w-[1440px] px-5 md:px-10 lg:pl-20'

function Block({ n, label, children, board }: { n: number; label: string; children: React.ReactNode; board?: boolean }) {
  return (
    <section aria-label={label} data-board={board || undefined} className={`${shell} py-16 md:py-24`}>
      <div className="grid gap-6 border-t rule pt-4 md:grid-cols-12">
        <h2 className="label md:col-span-3" data-label>
          {String(n).padStart(2, '0')} / {label}
        </h2>
        <div className="md:col-span-9">{children}</div>
      </div>
    </section>
  )
}

// Case-study template: hero, demo, problem, what I built, how it works, results, learnings, gallery.
// Sections with no data in projects.ts are skipped.
export default function Project() {
  const { slug } = useParams()
  const i = projects.findIndex((p) => p.slug === slug)
  const p = projects[i]
  const next = projects[(i + 1) % projects.length]
  const scope = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (p) document.title = `${p.title} — Dewey Raven Cabahug`
    return () => void (document.title = 'Dewey Raven Cabahug — Embedded Systems & AI Engineer')
  }, [p])

  useGSAP(() => void (scope.current && revealAll(scope.current)), { scope, dependencies: [slug], revertOnUpdate: true })

  if (!p)
    return (
      <div className={`${shell} py-40`}>
        <h1 className="display text-7xl">Project not found</h1>
        <Link to="/" className="btn mt-8">← Back home</Link>
      </div>
    )

  let n = 0
  return (
    <article ref={scope} key={p.slug}>
      <header className={`${shell} grid gap-10 pt-12 pb-12 lg:grid-cols-12`}>
        <div className="lg:col-span-5 lg:pt-10">
          <Link to="/#projects" className="label link">← All projects</Link>
          <h1 className="display mt-8 text-7xl md:text-9xl lg:text-7xl xl:text-8xl" data-split>{p.title}</h1>
          <p className="mt-6 max-w-[40ch] text-xl" data-fade>{p.oneLiner}</p>
          <dl className="mt-8 grid grid-cols-2 gap-4 border-t rule pt-4" data-fade>
            <div><dt className="label">Role</dt><dd className="mt-1 text-sm">{p.role}</dd></div>
            <div><dt className="label">Date</dt><dd className="mt-1 text-sm">{p.date}</dd></div>
            {p.team && <div className="col-span-2"><dt className="label">Team</dt><dd className="mt-1 text-sm">{p.team}</dd></div>}
            {p.credit && <div className="col-span-2"><dt className="label">Credit</dt><dd className="mt-1 text-sm"><a href={p.credit.href} target="_blank" rel="noreferrer" className="link underline decoration-[var(--rule)] underline-offset-4">{p.credit.text} ↗</a></dd></div>}
          </dl>
          <ul className="mt-6 flex flex-wrap gap-1.5">{p.tech.map((t) => <li key={t} className="tag">{t}</li>)}</ul>
          {(p.links.github || p.links.demo) && (
            <div className="mt-6 flex gap-3">
              {p.links.github && <a href={p.links.github} target="_blank" rel="noreferrer" className="btn" data-magnetic>GitHub ↗</a>}
              {p.links.demo && <a href={p.links.demo} target="_blank" rel="noreferrer" className="btn" data-magnetic>Live demo ↗</a>}
            </div>
          )}
        </div>
        <div className={`lg:col-span-7 ${p.board ? 'bg-board' : ''}`}>
          <Media
            src={p.thumb}
            alt={p.gallery?.[0]?.alt ?? p.title}
            eager
            fit={(p.board && p.thumb.endsWith('.png')) || p.thumb.includes('-framed') ? 'contain' : 'cover'}
            className="aspect-[4/3] h-full w-full"
            style={{ viewTransitionName: 'project-hero' }}
          />
        </div>
      </header>

      {p.video && (
        <Block n={++n} label="Demo">
          <div id="demo" data-clip className="overflow-hidden">
            <Media src={p.video} video poster={p.thumb} alt={`${p.title} demo video`} className="aspect-video w-full bg-ink" fit="contain" />
          </div>
        </Block>
      )}

      {p.problem && (
        <Block n={++n} label="The problem">
          <p className="display text-3xl md:text-5xl" data-split>{p.problem}</p>
        </Block>
      )}

      {(p.built || p.myPart) && (
        <Block n={++n} label="What I built">
          {p.myPart && <p className="max-w-[62ch] text-xl" data-fade>{p.myPart}</p>}
          {p.built && (
            <ul className="mt-8 grid gap-6 md:grid-cols-2">
              {p.built.map((b, k) => (
                <li key={b} className="border-t rule pt-3" data-fade>
                  <span className="label !text-signal">{String(k + 1).padStart(2, '0')}</span>
                  <p className="mt-2">{b}</p>
                </li>
              ))}
            </ul>
          )}
        </Block>
      )}

      {p.architecture && (
        <Block n={++n} label="How it works" board={p.board}>
          <div data-signal="circuit">
            <Flow steps={p.architecture} />
            {p.architectureNote && <p className="mt-8 max-w-[62ch] muted" data-fade>{p.architectureNote}</p>}
          </div>
        </Block>
      )}

      {p.results && (
        <Block n={++n} label="Results">
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3" data-signal="pulse">
            {p.results.map((s) => <Stat key={s.label} s={s} />)}
          </div>
          {p.resultsNote && <p className="mt-8 muted" data-fade>{p.resultsNote}</p>}
        </Block>
      )}

      {p.challenges && (
        <Block n={++n} label="Challenges & learnings">
          <ul className="max-w-[62ch] list-['—_'] space-y-3 pl-5 text-lg" data-fade>
            {p.challenges.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </Block>
      )}

      {p.gallery && p.gallery.length > 0 && (
        <Block n={++n} label="Gallery">
          <div className="grid gap-4 md:grid-cols-2">
            {p.gallery.map((g, k) => (
              <figure key={g.src} className={k === 0 && p.gallery!.length % 2 ? 'md:col-span-2' : ''}>
                <div data-clip className="overflow-hidden">
                  <Media src={g.src} video={g.src.endsWith('.mp4')} alt={g.alt} className="w-full bg-white" fit="contain" />
                </div>
                <figcaption className="label mt-2">{g.alt}</figcaption>
              </figure>
            ))}
          </div>
        </Block>
      )}

      <nav aria-label="Next project" className={`${shell} py-24`}>
        <Link to={`/projects/${next.slug}`} viewTransition data-cursor="View" className="group block border-t rule pt-6">
          <span className="label">Next project</span>
          <span className="display mt-2 block text-6xl transition-colors duration-[400ms] group-hover:text-signal md:text-9xl">{next.title} →</span>
        </Link>
      </nav>
    </article>
  )
}
