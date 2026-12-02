import { Section } from '@/components/ui/Section'
import { timeline } from '@/data/timeline'
export function Timeline() {
  return <Section id="timeline" label="// 06 · timeline" title="Along the way">
    <div className="timeline">{timeline.map((item) => <article key={item.title}><span className="timeline-dot" /><time className="mono">{item.period}</time><div><h3>{item.title}</h3><p>{item.detail}</p></div></article>)}</div>
  </Section>
}
