import avatar from '@/assets/avatar.png'
import { Section } from '@/components/ui/Section'
import { profile } from '@/data/profile'
import { useGithub } from '@/hooks/useGithub'

const principles = [
  ['Look ahead', 'Chess taught me to think a few moves deep before I commit to a design.'],
  ['Evaluate honestly', 'A bad position is only useful if I admit it is bad. Same for code.'],
  ['Treat blunders as data', 'Every bug and every lost game goes into the notebook.'],
]

export function About() {
  const github = useGithub() ?? profile.githubFallback
  const stats = [
    ['Public repositories', github.repos],
    ['Followers', github.followers],
    ['Stars earned', github.stars],
    ['Community', 'DevUp club'],
  ]

  return (
    <Section id="about" title="Profile" subtitle="Who is behind the keyboard.">
      <div className="about-grid">
        <article className="paper about-paper">
          <p className="about-lede"><span className="cap" aria-hidden="true">AI</span>{profile.bio.replace(/^AI/, '')}</p>
          <ul className="principles">
            {principles.map(([heading, text]) => (
              <li key={heading}><h3>{heading}</h3><p>{text}</p></li>
            ))}
          </ul>
        </article>

        <aside className="about-side">
          <div className="id-card">
            <img src={avatar} alt="" width={96} height={96} />
            <div>
              <p className="id-name">{profile.name}</p>
              <p className="eyebrow">@{profile.handle}</p>
            </div>
          </div>
          <dl className="leaders">
            {stats.map(([label, value]) => (
              <div key={label}><dt>{label}</dt><i aria-hidden="true" /><dd>{value}</dd></div>
            ))}
          </dl>
          <p className="about-edu">{profile.education}</p>
        </aside>
      </div>
    </Section>
  )
}
