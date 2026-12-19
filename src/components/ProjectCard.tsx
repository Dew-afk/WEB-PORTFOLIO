import { Link, useViewTransitionState } from 'react-router'
import type { Project } from '../data/projects'
import Media from './Media'

// A card whose image becomes the case-study hero via the View Transitions API.
export default function ProjectCard({ p, index }: { p: Project; index: number }) {
  const to = `/projects/${p.slug}`
  // featured projects also render in <Featured/>; only one element may own the transition name
  const morphing = useViewTransitionState(to) && !p.featured
  return (
    <article className="group flex flex-col">
      <Link to={to} viewTransition data-cursor="View" className="block overflow-hidden" aria-label={`${p.title} case study`}>
        <Media
          src={p.thumb}
          alt={p.title}
          fit={p.thumb.endsWith('.png') && p.board ? 'contain' : 'cover'}
          className="aspect-[4/3] w-full transition-transform duration-[900ms] ease-[var(--ease-out-expo)] group-hover:scale-[1.03]"
          style={{ viewTransitionName: morphing ? 'project-hero' : undefined }}
        />
      </Link>
      <div className="mt-4 flex items-baseline justify-between gap-4 border-t rule pt-3">
        <h3 className="display text-3xl">{p.title}</h3>
        <span className="label">{String(index + 1).padStart(2, '0')}</span>
      </div>
      <p className="mt-2 text-sm muted">{p.oneLiner}</p>
      <p className="label mt-3">{p.role}</p>
      <ul className="mt-3 flex flex-wrap gap-1.5">
        {p.tech.slice(0, 5).map((t) => (
          <li key={t} className="tag">{t}</li>
        ))}
      </ul>
      <Links p={p} className="mt-4" />
    </article>
  )
}

// Case Study / Demo Video / GitHub. Buttons without a link are hidden.
export function Links({ p, className = '' }: { p: Project; className?: string }) {
  return (
    <div className={`flex flex-wrap gap-x-5 gap-y-2 ${className}`}>
      <Link to={`/projects/${p.slug}`} viewTransition className="label link !text-[var(--fg)]">Case study →</Link>
      {p.video && <Link to={`/projects/${p.slug}#demo`} className="label link !text-[var(--fg)]">Demo video ▶</Link>}
      {p.links.demo && <a href={p.links.demo} target="_blank" rel="noreferrer" className="label link !text-[var(--fg)]">Live demo ↗</a>}
      {p.links.github && <a href={p.links.github} target="_blank" rel="noreferrer" className="label link !text-[var(--fg)]">GitHub ↗</a>}
    </div>
  )
}
