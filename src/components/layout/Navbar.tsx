import { useEffect, useState } from 'react'
import { Command, Moon, Sun, Menu, X } from 'lucide-react'
import { useTheme } from '@/hooks/useTheme'
import { profile } from '@/data/profile'

const links = ['About', 'Projects', 'Stack', 'Chess', 'Writing', 'Contact']
export function Navbar({ onOpenPalette }: { onOpenPalette: () => void }) {
  const [scrolled, setScrolled] = useState(false)
  const [progress, setProgress] = useState(0)
  const [active, setActive] = useState('about')
  const [open, setOpen] = useState(false)
  const { theme, toggle } = useTheme()
  useEffect(() => {
    const scroll = () => {
      setScrolled(window.scrollY > 24)
      const total = document.documentElement.scrollHeight - window.innerHeight
      setProgress(total ? window.scrollY / total * 100 : 0)
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id))
    }, { rootMargin: '-35% 0px -55%' })
    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section))
    window.addEventListener('scroll', scroll, { passive: true }); scroll()
    return () => { window.removeEventListener('scroll', scroll); observer.disconnect() }
  }, [])
  return <>
    <div className="scroll-progress" style={{ width: `${progress}%` }} />
    <header className={scrolled ? 'navbar scrolled' : 'navbar'}>
      <nav className="container nav-inner" aria-label="Main navigation">
        <a className="monogram mono" href="#top" aria-label="Aissa Dahmani home">AD</a>
        <div className="nav-links">
          {links.map((link) => <a key={link} className={active === link.toLowerCase() ? 'active' : ''} href={`#${link.toLowerCase()}`}>{link}</a>)}
        </div>
        <div className="nav-actions">
          <button className="icon-button theme-button" onClick={toggle} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>{theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}</button>
          <a className="cv-button" href={profile.cvUrl} target="_blank" rel="noreferrer">Download CV</a>
          <button className="palette-hint mono" onClick={onOpenPalette} aria-label="Open command palette"><Command size={13} /> K</button>
          <button className="icon-button menu-button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
        </div>
      </nav>
    </header>
    {open && <div className="mobile-menu">{links.map((link) => <a key={link} onClick={() => setOpen(false)} href={`#${link.toLowerCase()}`}>{link}</a>)}</div>}
  </>
}
