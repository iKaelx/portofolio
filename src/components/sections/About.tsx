import avatar from '@/assets/avatar.png'
import { Section } from '@/components/ui/Section'
import { profile } from '@/data/profile'
import { useGithub } from '@/hooks/useGithub'

const principles = [
  ['Think first', 'I sketch the design and the failure cases before I write the first line.'],
  ['Measure honestly', 'A model, or a service, is only as good as the metric you judge it by.'],
  ['Learn from bugs', 'Every bug and every failed experiment goes into the notebook.'],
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
