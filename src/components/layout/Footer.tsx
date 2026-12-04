import { Glyph } from '@/components/ui/Glyph'
import { profile } from '@/data/profile'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <span className="footer-sign" aria-hidden="true">{profile.name.split(' ')[0]}</span>
        <p className="footer-tagline">{profile.tagline}</p>
        <div className="footer-links">
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={profile.instagramUrl} target="_blank" rel="noreferrer">Instagram</a>
        </div>
        <div className="footer-copy">
          <span>© {year} {profile.name}</span>
          <a className="hint" href="#top"><Glyph kind="o" />Back to top</a>
        </div>
      </div>
    </footer>
  )
}
