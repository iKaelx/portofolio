import { ArrowUpRight } from 'lucide-react'
import { BrandIcon } from '@/components/ui/BrandIcon'
import { Section } from '@/components/ui/Section'
import { writing } from '@/data/writing'
export function Writing() {
  return <Section id="writing" label="// 05 · writing" title="Writing & teaching">
    <div className="writing-grid">{writing.length ? writing.map((item) => <a className="writing-card" href={item.url} target="_blank" rel="noreferrer" key={item.title}><BrandIcon brand={item.platform === 'LinkedIn' ? 'linkedin' : 'instagram'} width={18} height={18} /><div><span className="mono">{item.platform} · {item.date}</span><h3>{item.title}</h3><p>{item.excerpt}</p></div><ArrowUpRight className="writing-arrow" size={18} /></a>) : <article className="writing-card coming"><h3>Writing soon</h3><p>New notes are in progress.</p></article>}</div>
  </Section>
}
