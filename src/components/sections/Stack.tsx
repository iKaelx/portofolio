import type { CSSProperties } from 'react'
import { Section } from '@/components/ui/Section'
import { skillGroups } from '@/data/skills'

export function Stack() {
  return (
    <Section id="stack" title="My Skills" subtitle="Technologies I work with" glyph="b">
      <div className="skill-grid">
        {skillGroups.map((group) => (
          <article className="skill-card" key={group.title}>
            <h3 className="mono glow-text">{group.title}</h3>
            <ul className="chips">
              {group.skills.map((skill) => (
                <li key={skill.name} style={{ '--dot': skill.color } as CSSProperties}>
                  <i />{skill.name}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </Section>
  )
}
