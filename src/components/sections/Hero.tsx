import { useEffect, useState, type CSSProperties } from 'react'
import { ArrowRight, Download } from 'lucide-react'
import { BrandIcon } from '@/components/ui/BrandIcon'
import { NeonPiece } from '@/components/ui/pieces'
import { profile } from '@/data/profile'

const roles = ['AI Engineer', 'CS Student', 'Chess Player', 'Writer']
const rise = (index: number) => ({ '--i': index }) as CSSProperties

/** Types each role out, holds, deletes, then moves on. Shows the first role statically for reduced motion. */
function useTypewriter(words: string[]) {
  const still = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const [text, setText] = useState(still ? words[0] : '')
  const [word, setWord] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (still) return
    const full = words[word]
    const done = !deleting && text === full
    const empty = deleting && text === ''
    const delay = done ? 1500 : empty ? 300 : deleting ? 45 : 85
    const timer = window.setTimeout(() => {
      if (done) setDeleting(true)
      else if (empty) { setDeleting(false); setWord((value) => (value + 1) % words.length) }
      else setText(full.slice(0, text.length + (deleting ? -1 : 1)))
    }, delay)
    return () => window.clearTimeout(timer)
  }, [text, word, deleting, words, still])

  return text
}

export function Hero() {
  const role = useTypewriter(roles)
  const first = profile.name.split(' ')[0]

  return (
    <section id="top" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow rise" style={rise(0)}>{profile.name}</p>
          <h1 className="hero-name rise" style={rise(1)}>
            <NeonPiece type="p" className="h1-piece" />
            Hi, I'm <span className="glow-text">{first}</span>
            <NeonPiece type="p" className="h1-piece" />
          </h1>
          <p className="hero-role rise mono" style={rise(2)} aria-label={`I'm an ${roles.join(', ')}`}>
            <span aria-hidden="true">I'm a {role}<i className="caret" /></span>
          </p>
          <p className="hero-lede rise" style={rise(3)}>{profile.shortBio}</p>
          <div className="hero-actions rise" style={rise(4)}>
            <a className="btn btn-primary" href={profile.cvUrl} target="_blank" rel="noreferrer">
              <Download size={17} /> Download CV
            </a>
            <a className="btn btn-quiet" href="#projects">View projects <ArrowRight size={17} /></a>
          </div>
          <div className="social-row rise" style={rise(5)}>
            <a className="icon-btn" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <BrandIcon brand="github" width={18} height={18} />
            </a>
            <a className="icon-btn" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <BrandIcon brand="linkedin" width={18} height={18} />
            </a>
            <a className="icon-btn" href={profile.instagramUrl} target="_blank" rel="noreferrer" aria-label="Instagram">
              <BrandIcon brand="instagram" width={18} height={18} />
            </a>
          </div>
        </div>

        <div className="hero-art rise" style={rise(3)} aria-hidden="true">
          <div className="halo" />
          <NeonPiece type="n" className="hero-piece" />
          <span className="float-chip chip-a mono">e4</span>
          <span className="float-chip chip-b mono">&lt;/&gt;</span>
          <NeonPiece type="p" className="mini-piece mini-a" />
          <NeonPiece type="r" className="mini-piece mini-b" />
          <div className="code-card mono">
            <span className="c-dim">1</span> <span className="c-key">while</span> (alive) {'{'}
            <br /><span className="c-dim">2</span>&nbsp;&nbsp;<span className="c-fn">learn</span>(); <span className="c-fn">build</span>();
            <br /><span className="c-dim">3</span> {'}'}
          </div>
        </div>
      </div>
    </section>
  )
}
