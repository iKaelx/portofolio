import { useEffect, useState } from 'react'
import { ArrowDown } from 'lucide-react'
import { motion } from 'framer-motion'
import { BrandIcon } from '@/components/ui/BrandIcon'
import { profile } from '@/data/profile'
import { useGithub } from '@/hooks/useGithub'
import { useReducedMotion } from '@/hooks/useReducedMotion'

function ChessArtwork() {
  const squares = Array.from({ length: 64 }, (_, index) => ({
    key: index,
    isDark: (Math.floor(index / 8) + index % 8) % 2 === 1,
  }))

  return (
    <div className="hero-chess-art" role="img" aria-label="A sculpted pink chess knight on a midnight-blue board">
      <span className="hero-art-coordinate mono">35° 41′ 22″ N</span>
      <div className="hero-art-board" aria-hidden="true">
        {squares.map((square) => (
          <span className={square.isDark ? 'art-square dark' : 'art-square'} key={square.key} />
        ))}
      </div>
      <div className="hero-knight" aria-hidden="true">
        <svg viewBox="0 0 240 280" role="presentation">
          <ellipse className="knight-shadow" cx="121" cy="254" rx="91" ry="14" />
          <path className="knight-piece" d="M38 232c8-17 20-29 39-38 13-7 22-15 27-28l-20-19c-13-12-19-25-16-42 3-19 16-33 34-43 16-9 36-10 53-4l17-24 18 14-17 24c12 17 17 38 12 58-4 19-16 36-32 48l-7 18c15 12 27 25 35 38H38Z" />
          <path className="knight-neck" d="M99 164c19-12 40-15 61-7 18 7 31 21 38 40l-17 31c-13-14-29-25-48-31-19-6-36-3-50 8-7-14-2-30 16-41Z" />
          <path className="knight-mane" d="M91 101c17 5 32 15 43 29l-21 18c-17-10-31-12-43-7-7-14-1-31 21-40Zm-15 55c13-6 28-5 44 4l-17 21c-12-6-25-7-38-2-1-8 3-17 11-23Z" />
          <path className="knight-ear" d="M151 47l12-28 15 20-14 20Z" />
          <path className="knight-nostril" d="M61 107c9-8 19-11 30-8l-4 16c-10 4-19 2-26-8Z" />
          <circle className="knight-eye" cx="145" cy="84" r="6" />
          <circle className="knight-eye-highlight" cx="147" cy="82" r="2" />
          <path className="knight-brow" d="M128 69c10-8 24-9 35-3" />
          <path className="knight-base" d="M31 230h174l-10 17H42l-11-17Zm19 24h136l12 12H38l12-12Z" />
          <path className="knight-highlight" d="M98 54c22-7 43-1 58 17-15-9-30-11-44-5-14 6-25 19-31 38-3-21 2-38 17-50Z" />
        </svg>
      </div>
      <span className="hero-art-note mono">KNIGHT TO F3 <i>↗</i></span>
      <span className="hero-art-caption">A good move changes the whole board.</span>
    </div>
  )
}

export function Hero() {
  const github = useGithub()
  const [role, setRole] = useState(0)
  const reduced = useReducedMotion()
  const roles = ['AI Engineer', 'Writer', 'Chess Player']
  useEffect(() => {
    if (reduced) return
    const timer = window.setInterval(() => setRole((value) => (value + 1) % roles.length), 2600)
    return () => window.clearInterval(timer)
  }, [reduced, roles.length])
  const numbers = github ?? profile.githubFallback

  return (
    <section id="top" className="hero-section">
      <div className="container hero-grid">
        <motion.div
          className="hero-copy"
          initial={reduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <div className="hero-status mono"><i /> Computer science · UMBB · Algeria</div>
          <p className="hero-label mono">FIELD NOTES — 01<span className="cursor" /></p>
          <h1><span>Aissa</span><span>Dahmani</span></h1>
          <p className="type-line mono">{roles[role]}</p>
          <p className="hero-bio">{profile.tagline} {profile.shortBio}</p>
          <div className="hero-actions">
            <a className="primary-button" href="#projects">See what I make</a>
            <a className="ghost-button" href="#contact">Say hello</a>
          </div>
          <div className="social-row">
            <a href={profile.github} aria-label="GitHub"><BrandIcon brand="github" width={18} height={18} /></a>
            <a href={profile.linkedin} aria-label="LinkedIn"><BrandIcon brand="linkedin" width={18} height={18} /></a>
            <a href={profile.instagramUrl} aria-label="Instagram"><BrandIcon brand="instagram" width={18} height={18} /></a>
          </div>
        </motion.div>
        <ChessArtwork />
      </div>
      <div className="container hero-bottom">
        <a href="#about" className="scroll-indicator mono"><ArrowDown size={15} /> scroll</a>
        <div className="live-numbers" aria-label="GitHub statistics">
          <span><strong>{numbers.repos}</strong><small>repositories</small></span>
          <span><strong>{numbers.followers}</strong><small>followers</small></span>
          <span><strong>{numbers.stars}</strong><small>stars</small></span>
        </div>
      </div>
    </section>
  )
}
