import { Link, useLocation, useNavigate } from 'react-router'
import { profile } from '../data/projects'
import { scrollToId } from '../lib/motion'

const links = ['Projects', 'Experience', 'Skills', 'About', 'Contact']

export default function Navbar() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    if (pathname === '/') scrollToId(id)
    else navigate(`/#${id}`)
  }

  return (
    <header className="sticky top-0 z-50 border-b rule bg-[var(--bg)]/85 backdrop-blur-sm transition-colors duration-[600ms]">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:bg-signal focus:px-3 focus:py-2 focus:text-ink">
        Skip to content
      </a>
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-[1440px] items-center gap-6 px-5 md:px-10 lg:pl-20">
        <Link to="/" className="display text-2xl leading-none">
          Dewey <em>R.</em> Cabahug
        </Link>
        <ul className="ml-auto hidden gap-6 md:flex">
          {links.map((l) => (
            <li key={l}>
              <a href={`/#${l.toLowerCase()}`} onClick={go(l.toLowerCase())} className="label link !text-[var(--fg)]">
                {l}
              </a>
            </li>
          ))}
        </ul>
        <a href={profile.resume} download className="btn ml-auto !px-3 !py-2 md:ml-0" data-magnetic>
          Resume ↓
        </a>
      </nav>
    </header>
  )
}
