import { Section } from '@/components/ui/Section'
import { skillGroups } from '@/data/skills'

export function Stack() {
  return (
    <Section id="stack" index="03" label="Stack" title="Tools I use">
      <dl className="stack-list">
        {skillGroups.map((group) => (
          <div className="stack-row" key={group.title}>
            <dt className="eyebrow">{group.title}</dt>
            <dd>
              <ul className="stack-items">
                {group.skills.map((skill) => <li key={skill.name}>{skill.name}</li>)}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
