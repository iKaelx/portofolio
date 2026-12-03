import { Section } from '@/components/ui/Section'
import { timeline } from '@/data/timeline'

export function Timeline() {
  return (
    <Section id="timeline" index="06" label="Timeline" title="Along the way">
      <ol className="log-list">
        {timeline.map((item) => (
          <li className="log-row" key={item.title}>
            <span className="log-meta">{item.period}</span>
            <div>
              <h3 className="log-title">{item.title}</h3>
              <p className="log-text">{item.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  )
}
