import { profile } from '@/data/profile'

const year = new Date().getFullYear()

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <span>© {year} {profile.name}</span>
        <p className="footer-tagline"><b>&gt;</b> {profile.tagline}</p>
        <div className="footer-links">
          <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a href={profile.instagramUrl} target="_blank" rel="noreferrer">Instagram</a>
          <a href="#top">Top ↑</a>
        </div>
      </div>
    </footer>
  )
}
