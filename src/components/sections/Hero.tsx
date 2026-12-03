import type { CSSProperties } from 'react'
import { ArrowRight } from 'lucide-react'
import { BrandIcon } from '@/components/ui/BrandIcon'
import { ChessBoard } from '@/components/ui/ChessBoard'
import { profile } from '@/data/profile'
import { useGithub } from '@/hooks/useGithub'

/** Ruy López after 1.e4 e5 2.Nf3 Nc6 3.Bb5. */
const DIAGRAM_FEN = 'r1bqkbnr/pppp1ppp/2n5/1B2p3/4P3/5N2/PPPP1PPP/RNBQK2R'

const rise = (index: number) => ({ '--i': index }) as CSSProperties

export function Hero() {
  const github = useGithub() ?? profile.githubFallback
  const [first, ...rest] = profile.name.split(' ')

  return (
    <section id="top" className="hero">
      <div className="wrap">
        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow rise" style={rise(0)}>{profile.title}</p>
            <h1 className="hero-name rise" style={rise(1)} aria-label={profile.name}>
              <span aria-hidden="true">{first}</span>
              <span className="second" aria-hidden="true">{rest.join(' ')}</span>
            </h1>
            <p className="hero-lede rise" style={rise(2)}>{profile.shortBio}</p>
            <div className="hero-actions rise" style={rise(3)}>
              <a className="btn btn-primary" href="#projects">See what I make <ArrowRight size={17} /></a>
              <a className="inline-link" href="#contact">Say hello</a>
            </div>
            <div className="social-links rise" style={rise(4)}>
              <a className="inline-link" href={profile.github} target="_blank" rel="noreferrer">
                <BrandIcon brand="github" width={16} height={16} />GitHub
              </a>
              <a className="inline-link" href={profile.linkedin} target="_blank" rel="noreferrer">
                <BrandIcon brand="linkedin" width={16} height={16} />LinkedIn
              </a>
              <a className="inline-link" href={profile.instagramUrl} target="_blank" rel="noreferrer">
                <BrandIcon brand="instagram" width={16} height={16} />Instagram
              </a>
            </div>
          </div>

          <figure className="hero-figure rise" style={rise(3)}>
            <ChessBoard
              fen={DIAGRAM_FEN}
              lastMove={{ from: 'f1', to: 'b5' }}
              arrow={{ from: 'f1', to: 'b5' }}
              label="Chess diagram: the Ruy López after 3. Bishop to b5, with an arrow showing the bishop's move."
            />
            <figcaption className="fig-caption">
              <b>Fig. 1</b>
              <span>Ruy López, after 3. Bb5. A good move changes the whole board.</span>
            </figcaption>
          </figure>
        </div>

        <dl className="hero-facts rise" style={rise(5)}>
          <div><dt className="eyebrow">Based in</dt><dd>{profile.location}</dd></div>
          <div><dt className="eyebrow">Studying</dt><dd>Computer science at UMBB</dd></div>
          <div><dt className="eyebrow">Focus</dt><dd>Deep learning, LLM agents, MLOps</dd></div>
          <div>
            <dt className="eyebrow">On GitHub</dt>
            <dd className="num">{github.repos} repos · {github.followers} followers · {github.stars} stars</dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
