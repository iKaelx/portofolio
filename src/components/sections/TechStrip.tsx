import { skillGroups } from '@/data/skills'

const featured = ['Python', 'PyTorch', 'React', 'Go', 'PostgreSQL', 'Docker', 'LangGraph', 'Node.js', 'TensorFlow', 'Git']
const known = new Set(skillGroups.flatMap((group) => group.skills.map((skill) => skill.name)))
const names = featured.filter((name) => known.has(name))

/** Amber band under the hero with the core stack scrolling past. */
export function TechStrip() {
  const row = (hidden: boolean) => (
    <ul className="strip-row" aria-hidden={hidden || undefined}>
      {names.map((name) => (
        <li key={name}><i />{name}</li>
      ))}
    </ul>
  )
  return (
    <div className="tech-strip" role="region" aria-label="Core technologies">
      <div className="strip-track">{row(false)}{row(true)}</div>
    </div>
  )
}
