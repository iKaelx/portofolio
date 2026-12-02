import { Section } from '@/components/ui/Section'
import { skillGroups } from '@/data/skills'
export function Stack() {
  const marquee = skillGroups.flatMap((group) => group.skills)
  return <Section id="stack" label="// 03 · stack" title="Tools I use">
    <div className="stack-grid">{skillGroups.map((group) => <article className="stack-panel" key={group.title}><h3 className="mono">{group.title}</h3><div className="skill-pills">{group.skills.map((skill) => <span className="skill-pill" key={skill.name}><i style={{ background: skill.color }} />{skill.name}</span>)}</div></article>)}</div>
    <div className="marquees" aria-hidden="true">{[0,1].map((row) => <div className={`marquee-row marquee-${row}`} key={row}><div className="marquee-track">{[0,1].map((copy) => <div key={copy}>{marquee.map((skill) => <span key={`${copy}-${skill.name}`} className="mono">{skill.name}</span>)}</div>)}</div></div>)}</div>
  </Section>
}
