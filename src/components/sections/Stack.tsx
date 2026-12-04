import { Section } from '@/components/ui/Section'
import { skillGroups } from '@/data/skills'

const roman = ['I', 'II', 'III']

export function Stack() {
  return (
    <Section id="stack" title="Skills" subtitle="The tools I reach for, grouped by what they do.">
      <div className="skill-grid">
        {skillGroups.map((group, index) => (
          <article className="skill-col" key={group.title}>
            <p className="skill-num" aria-hidden="true">{roman[index]}</p>
            <h3 className="skill-title">{group.title}</h3>
            <ul className="skill-list">
              {group.skills.map((skill) => <li key={skill.name}>{skill.name}</li>)}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  )
}
