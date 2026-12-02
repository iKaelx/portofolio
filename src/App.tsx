import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { Projects } from './components/sections/Projects'
import { Stack } from './components/sections/Stack'
import { Writing } from './components/sections/Writing'
import { Timeline } from './components/sections/Timeline'
import { Contact } from './components/sections/Contact'
import { Intro } from './components/layout/Intro'
import { Cursor } from './components/layout/Cursor'
import { CommandPalette } from './components/layout/CommandPalette'
import { ErrorBoundary } from './components/ui/ErrorBoundary'
import { Toast } from './components/ui/Toast'

const Chess = lazy(() => import('./components/sections/Chess').then((m) => ({ default: m.Chess })))

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [goodOpening, setGoodOpening] = useState(false)
  const sequence = useRef('')

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((open) => !open)
      }
      sequence.current = (sequence.current + event.key.toLowerCase()).slice(-2)
      if (sequence.current === 'e4') {
        setGoodOpening(true)
        document.querySelector('#chess')?.classList.add('easter-active')
        window.setTimeout(() => setGoodOpening(false), 2400)
        window.setTimeout(() => document.querySelector('#chess')?.classList.remove('easter-active'), 2400)
      }
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const targets = document.querySelectorAll('.section-heading, .about-grid, .principles-grid, .project-card, .stack-panel, .chess-grid, .writing-card, .timeline article, .contact-grid')
    targets.forEach((target) => target.classList.add('reveal-ready'))
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { rootMargin: '0px 0px -10%', threshold: 0.12 })
    targets.forEach((target) => observer.observe(target))
    return () => observer.disconnect()
  }, [])

  return (
    <ErrorBoundary>
      <a className="skip-link" href="#main">Skip to content</a>
      <Intro />
      <Cursor />
      <Navbar onOpenPalette={() => setPaletteOpen(true)} />
      <main id="main">
        <Hero />
        <About />
        <Projects />
        <Stack />
        <Suspense fallback={<div className="section"><div className="container">Loading chess...</div></div>}>
          <Chess />
        </Suspense>
        <Writing />
        <Timeline />
        <Contact />
      </main>
      <Footer />
      <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      {goodOpening && <Toast message="Good opening." />}
    </ErrorBoundary>
  )
}
