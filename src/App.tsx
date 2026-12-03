import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { CommandPalette } from './components/layout/CommandPalette'
import { Hero } from './components/sections/Hero'
import { TechStrip } from './components/sections/TechStrip'
import { About } from './components/sections/About'
import { Projects } from './components/sections/Projects'
import { Stack } from './components/sections/Stack'
import { Writing } from './components/sections/Writing'
import { Timeline } from './components/sections/Timeline'
import { Contact } from './components/sections/Contact'
import { ErrorBoundary } from './components/ui/ErrorBoundary'
import { Toast } from './components/ui/Toast'
import { showToast } from './lib/toast'

const Chess = lazy(() => import('./components/sections/Chess').then((m) => ({ default: m.Chess })))

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false)
  const typed = useRef('')

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((open) => !open)
        return
      }
      // Easter egg: type "e4" anywhere outside a form field.
      const target = event.target as HTMLElement
      if (target.closest('input, textarea, [contenteditable]') || event.key.length !== 1) return
      typed.current = (typed.current + event.key.toLowerCase()).slice(-2)
      if (typed.current === 'e4') showToast('Good opening.')
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <a className="skip-link" href="#main">Skip to content</a>
        <Navbar onOpenPalette={() => setPaletteOpen(true)} />
        <main id="main">
          <Hero />
          <TechStrip />
          <About />
          <Projects />
          <Stack />
          <Suspense fallback={<section className="section" id="chess" aria-busy="true" style={{ minHeight: 640 }} />}>
            <Chess />
          </Suspense>
          <Writing />
          <Timeline />
          <Contact />
        </main>
        <Footer />
        <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
        <Toast />
      </MotionConfig>
    </ErrorBoundary>
  )
}
