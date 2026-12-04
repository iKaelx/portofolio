import { useEffect, useState } from 'react'
import { Command, Menu, X } from 'lucide-react'
import { NeonPiece } from '@/components/ui/pieces'
import { navLinks } from '@/data/nav'
import { profile } from '@/data/profile'

export function Navbar({ onOpenPalette }: { onOpenPalette: () => void }) {
  const [stuck, setStuck] = useState(false)
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState('')
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setStuck(window.scrollY > 8)
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0)
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    )
    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section))
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); observer.disconnect() }
  }, [])

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey) }
  }, [open])

  /** The L1 and R1 keys step to the previous or next section. */
  const step = (direction: -1 | 1) => {
    const current = navLinks.findIndex((link) => link.id === active)
    const next = navLinks[Math.min(navLinks.length - 1, Math.max(0, current + direction))]
    document.getElementById(next.id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      <header className={stuck || open ? 'site-header is-stuck' : 'site-header'}>
        <nav className="wrap bar" aria-label="Main navigation" style={{ position: 'relative', zIndex: 70 }}>
          <a className="logo" href="#top" aria-label={`${profile.name}, back to top`} onClick={() => setOpen(false)}>
            <NeonPiece type="n" />
            {profile.name.split(' ').map((part) => part[0]).join('')}
          </a>

          <div className="tabs-nav">
            <button className="key" onClick={() => step(-1)} aria-label="Previous section">L1</button>
            <ul className="nav-list">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a className="nav-link" href={`#${link.id}`} aria-current={active === link.id ? 'true' : undefined}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <button className="key" onClick={() => step(1)} aria-label="Next section">R1</button>
          </div>

          <div className="bar-end">
            <button className="icon-btn tool-kbd" onClick={onOpenPalette} aria-label="Open command palette">
              <Command size={15} />
            </button>
            <a className="bar-cv" href={profile.cvUrl} target="_blank" rel="noreferrer">CV</a>
            <button
              className="icon-btn menu-btn"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls="mobile-nav"
              aria-label={open ? 'Close menu' : 'Open menu'}
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
        <div className="progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
      </header>

      {open && (
        <nav className="mobile-nav" id="mobile-nav" aria-label="Mobile navigation">
          <ul>
            {navLinks.map((link) => (
              <li key={link.id}>
                <a className="mobile-link" href={`#${link.id}`} onClick={() => setOpen(false)}>
                  <span className="roman">{link.index}</span>{link.label}
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn-quiet" href={profile.cvUrl} target="_blank" rel="noreferrer">Download CV</a>
        </nav>
      )}
    </>
  )
}
