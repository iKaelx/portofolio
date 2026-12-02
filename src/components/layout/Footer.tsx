import { BrandIcon } from '@/components/ui/BrandIcon'
import { profile } from '@/data/profile'
export function Footer() {
  return <footer className="footer">
    <div className="container">
      <svg className="footer-wave" viewBox="0 0 1120 80" role="img" aria-label="Decorative animated wave">
        <path d="M0 40 C180 10 270 70 430 40 S730 10 1120 40" fill="none" stroke="var(--accent)" strokeWidth="1" />
        <path d="M0 48 C210 78 300 18 470 48 S790 78 1120 48" fill="none" stroke="var(--accent-2)" strokeWidth="1" />
      </svg>
      <p className="tagline">{profile.tagline}</p>
      <div className="footer-bottom">
        <span>Designed and built by {profile.name}</span>
        <span>{new Date().getFullYear()}</span>
        <div className="social-row">
          <a href={profile.github} aria-label="GitHub"><BrandIcon brand="github" width={17} height={17} /></a>
          <a href={profile.linkedin} aria-label="LinkedIn"><BrandIcon brand="linkedin" width={17} height={17} /></a>
          <a href={profile.instagramUrl} aria-label="Instagram"><BrandIcon brand="instagram" width={17} height={17} /></a>
        </div>
      </div>
    </div>
  </footer>
}
