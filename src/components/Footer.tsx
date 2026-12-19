import { profile } from '../data/projects'

// Sticky reveal: the footer sits fixed under the page; this clipped wrapper uncovers it on scroll.
export default function Footer() {
  return (
    <div className="relative h-[70svh]" style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)' }}>
      <footer className="fixed bottom-0 flex h-[70svh] w-full flex-col justify-between bg-ink px-5 pt-10 pb-6 text-paper md:px-10 lg:pl-20">
        <div className="grid gap-6 md:grid-cols-12">
          <p className="label !text-[#a8a59d] md:col-span-3">99 / Contact</p>
          <ul className="flex flex-wrap gap-6 md:col-span-9 md:justify-end">
            <li><a className="link" href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><a className="link" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a></li>
            <li><a className="link" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a></li>
            <li><a className="link" href={profile.resume} download>Resume ↓</a></li>
          </ul>
        </div>
        <div>
          <p className="display text-[17vw] leading-[0.8] md:text-[13vw]">
            Dewey <em className="text-signal">Raven</em>
            <br />
            Cabahug
          </p>
          <p className="label mt-6 !text-[#a8a59d]">© 2026 Dewey Raven Cabahug · Built with React + Tailwind</p>
        </div>
      </footer>
    </div>
  )
}
