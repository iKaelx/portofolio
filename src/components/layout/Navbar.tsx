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

  return (
    <>
      <header className={stuck || open ? 'site-header is-stuck' : 'site-header'}>
        <nav className="pill" aria-label="Main navigation" style={{ zIndex: 70 }}>
          <a className="logo" href="#top" aria-label={`${profile.name}, back to top`} onClick={() => setOpen(false)}>
            <NeonPiece type="n" />
            {profile.name.split(' ').map((part) => part[0]).join('')}
          </a>
          <ul className="nav-list">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a className="nav-link" href={`#${link.id}`} aria-current={active === link.id ? 'true' : undefined}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <button className="icon-btn tool-kbd" onClick={onOpenPalette} aria-label="Open command palette">
            <Command size={16} />
          </button>
          <a className="btn btn-primary pill-cta" href="#contact">Hire me</a>
          <button
            className="icon-btn menu-btn"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
          <div className="progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
        </nav>
      </header>

      {open && (
        <nav className="mobile-nav" id="mobile-nav" aria-label="Mobile navigation">
          <ul>
            {navLinks.map((link) => (
              <li key={link.id}>
                <a className="mobile-link" href={`#${link.id}`} onClick={() => setOpen(false)}>
                  <span className="eyebrow">{link.index}</span>{link.label}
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
