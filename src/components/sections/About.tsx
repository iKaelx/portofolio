import { CountUp } from '@/components/ui/CountUp'
import { NeonPiece } from '@/components/ui/pieces'
import { Section } from '@/components/ui/Section'
import { profile } from '@/data/profile'
import { useGithub } from '@/hooks/useGithub'

const cards = [
  ['How I think', 'Chess shaped how I solve problems: look a few moves ahead, evaluate honestly, and treat blunders as data.'],
  ['What I build', 'AI agents, machine-learning systems and backend services, then I write about what I learned to make hard ideas simple.'],
]

export function About() {
  const github = useGithub() ?? profile.githubFallback
  const stats = [
    { value: github.repos, label: 'Public repos' },
    { value: github.followers, label: 'Followers' },
    { value: github.stars, label: 'Stars earned' },
    { value: 1, label: 'Club: DevUp' },
  ]

  return (
    <Section id="about" title="About Me" subtitle="Get to know me" glyph="k">
      <div className="about-grid">
        <div className="about-copy">
          <p className="about-lede">{profile.bio}</p>
          <ul className="stats">
            {stats.map((stat) => (
              <li key={stat.label}>
                <b className="glow-text mono"><CountUp to={stat.value} /></b>
                <span>{stat.label}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="about-art" aria-hidden="true">
          <div className="halo" />
          <NeonPiece type="k" className="about-piece" />
        </div>

        <div className="about-cards">
          {cards.map(([heading, text]) => (
            <article className="info-card" key={heading}>
              <h3 className="glow-text">{heading}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </Section>
  )
}
