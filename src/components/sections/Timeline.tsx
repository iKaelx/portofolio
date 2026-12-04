import { Section } from '@/components/ui/Section'
import { timeline } from '@/data/timeline'

const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']

export function Timeline() {
  return (
    <Section id="timeline" title="Journey" subtitle="Where I've been and what I'm building">
      <ol className="journey">
        {timeline.map((item, index) => (
          <li className="journey-item" key={item.title}>
            <span className="journey-num" aria-hidden="true">{ROMAN[index]}</span>
            <article>
              <span className="eyebrow">{item.period}</span>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </article>
          </li>
        ))}
      </ol>
    </Section>
  )
}
