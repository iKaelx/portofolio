import { ArrowUpRight } from 'lucide-react'
import { BrandIcon } from '@/components/ui/BrandIcon'
import { Section } from '@/components/ui/Section'
import { writing } from '@/data/writing'

export function Writing() {
  return (
    <Section id="writing" title="Writing" subtitle="Making hard ideas simple" glyph="p">
      {writing.length ? (
        <ul className="post-grid">
          {writing.map((item) => (
            <li className="post-card" key={item.title}>
              <span className="post-meta mono">
                <BrandIcon brand={item.platform === 'LinkedIn' ? 'linkedin' : 'instagram'} width={14} height={14} />
                {item.platform} · {item.date}
              </span>
              <h3 className="post-title">
                <a className="project-link" href={item.url} target="_blank" rel="noreferrer">{item.title}</a>
              </h3>
              <p>{item.excerpt}</p>
              <ArrowUpRight className="post-arrow" size={20} aria-hidden="true" />
            </li>
          ))}
        </ul>
      ) : (
        <p className="fallback">New notes are in progress.</p>
      )}
    </Section>
  )
}
