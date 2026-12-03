import { Section } from '@/components/ui/Section'
import { profile } from '@/data/profile'

const facts = [
  ['Role', 'AI engineer, CS student, writer'],
  ['Focus', 'Deep learning · LLM agents · MLOps · backend systems'],
  ['How I think', 'Chess first, code second. Always look three moves ahead.'],
  ['Community', 'Part of the DevUp scientific club'],
  ['Right now', 'Learning in public, one project at a time'],
]

const principles = [
  ['Learn deliberately', 'Study the idea, then make it concrete.'],
  ['Build honestly', 'Measure what matters and expose tradeoffs.'],
  ['Share clearly', 'Turn useful knowledge into simple explanations.'],
]

export function About() {
  const [lead, ...rest] = profile.bio.split('. ')
  return (
    <Section id="about" index="01" label="About" title="A little context">
      <p className="about-lede">{lead}.</p>
      <p className="about-text">{rest.join('. ')}</p>

      <dl className="defs">
        {facts.map(([term, detail]) => (
          <div key={term}><dt className="eyebrow">{term}</dt><dd>{detail}</dd></div>
        ))}
      </dl>

      <div className="principles">
        {principles.map(([title, detail], index) => (
          <article className="principle" key={title}>
            <span className="num">0{index + 1}</span>
            <h3>{title}</h3>
            <p>{detail}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
