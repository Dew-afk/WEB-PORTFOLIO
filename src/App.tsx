import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { scrollToId, scrollToTop, startLenis } from './lib/motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SignalLine from './components/SignalLine'
import Cursor from './components/Cursor'
import Preloader from './components/Preloader'

export default function App() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const stop = startLenis()
    // late fonts reflow the page: re-measure, and re-land on the #hash if we arrived with one
    document.fonts.ready.then(() => {
      ScrollTrigger.refresh()
      if (location.hash) scrollToId(location.hash.slice(1), true)
    })
    return stop
  }, [])

  // Child pages have built their ScrollTriggers by now; re-measure, then jump to the top or the #hash.
  useEffect(() => {
    ScrollTrigger.refresh()
    if (hash)
      requestAnimationFrame(() => {
        ScrollTrigger.refresh()
        scrollToId(hash.slice(1), true)
      })
    else scrollToTop()
  }, [pathname, hash])

  return (
    <>
      <Preloader />
      <Cursor />
      <Navbar />
      <main id="main" className="relative">
        <Outlet />
      </main>
      {/* after <main>: its triggers must be created after the pinned section so their positions include the pin */}
      <SignalLine />
      <Footer />
    </>
  )
}
