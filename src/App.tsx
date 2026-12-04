import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { Navbar } from './components/layout/Navbar'
import { Footer } from './components/layout/Footer'
import { CommandPalette } from './components/layout/CommandPalette'
import { Hero } from './components/sections/Hero'
import { About } from './components/sections/About'
import { Projects } from './components/sections/Projects'
import { Stack } from './components/sections/Stack'
import { Timeline } from './components/sections/Timeline'
import { Contact } from './components/sections/Contact'
import { ErrorBoundary } from './components/ui/ErrorBoundary'
import { Toast } from './components/ui/Toast'

export default function App() {
  const [paletteOpen, setPaletteOpen] = useState(false)

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setPaletteOpen((open) => !open)
        return
      }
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
          <About />
          <Projects />
          <Stack />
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
