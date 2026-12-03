import { Section } from '@/components/ui/Section'
import { timeline } from '@/data/timeline'

export function Timeline() {
  return (
    <Section id="timeline" title="Journey" subtitle="Where I've been and what I'm building" glyph="n">
      <ol className="journey">
        {timeline.map((item) => (
          <li className="journey-item" key={item.title}>
            <i className="journey-dot" />
            <article className="info-card">
              <span className="eyebrow">{item.period}</span>
              <h3 className="glow-text">{item.title}</h3>
              <p>{item.detail}</p>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  )
}
