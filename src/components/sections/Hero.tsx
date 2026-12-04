import type { CSSProperties } from 'react'
import { ArrowRight, Download } from 'lucide-react'
import character from '@/assets/character.png'
import { Glyph } from '@/components/ui/Glyph'
import { NeonPiece } from '@/components/ui/pieces'
import { profile } from '@/data/profile'

const year = new Date().getFullYear()
const rise = (index: number) => ({ '--i': index }) as CSSProperties

const sheet = [
  ['Class', 'AI Engineer'],
  ['Origin', profile.location],
  ['Guild', 'UMBB · Computer Science'],
  ['Pastime', 'Chess, writing'],
  ['Opening', 'e4, always'],
]

const verses = [
  ['I', 'AI engineer and CS student who turns ideas into working intelligent systems.'],
  ['II', 'I write about AI and computer science to make hard ideas simple, and teach other students.'],
  ['III', 'Chess shapes how I solve problems: look ahead, evaluate honestly, treat blunders as data.'],
]

export function Hero() {
  const first = profile.name.split(' ')[0]
  const last = profile.name.split(' ').slice(1).join(' ')

  return (
    <section id="top" className="hero">
      <div className="hero-floor" aria-hidden="true" />
      <span className="edge-mark" aria-hidden="true">Portfolio · {year}</span>
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <ol className="verses rise" style={rise(0)}>
            {verses.map(([n, text]) => (
              <li key={n}><span className="roman">{n}</span>{text}</li>
            ))}
          </ol>

          <div className="hero-main">
            <h1 className="hero-name rise" style={rise(1)}>
              <span className="name-first">{first}</span>
              <span className="name-last">{last}</span>
            </h1>
            <dl className="sheet rise" style={rise(2)}>
              {sheet.map(([label, value]) => (
                <div key={label}><dt>{label} /</dt><dd>{value}</dd></div>
              ))}
            </dl>
            <div className="hero-actions rise" style={rise(3)}>
              <a className="btn btn-primary" href="#projects">View projects <ArrowRight size={16} /></a>
              <a className="btn btn-quiet" href={profile.cvUrl} target="_blank" rel="noreferrer"><Download size={16} /> CV</a>
              <span className="hint"><Glyph kind="x" />Scroll</span>
            </div>
          </div>
        </div>

        <div className="hero-figure rise" style={rise(1)}>
          <svg className="stamp" viewBox="0 0 200 200" aria-hidden="true">
            <defs><path id="ring" d="M100,100 m-82,0 a82,82 0 1,1 164,0 a82,82 0 1,1 -164,0" /></defs>
            <text><textPath href="#ring">Learn it · Build it · Share it · Learn it · Build it · Share it</textPath></text>
          </svg>
          <NeonPiece type="n" className="stamp-piece" />
          <img src={character} alt="Illustrated portrait of Aissa, a boy with round glasses drinking from a cup" width={1024} height={1024} />
          <span className="signature" aria-hidden="true">{first}</span>
        </div>
      </div>
    </section>
  )
}
