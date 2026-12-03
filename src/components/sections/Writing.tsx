import { ArrowUpRight } from 'lucide-react'
import { BrandIcon } from '@/components/ui/BrandIcon'
import { Section } from '@/components/ui/Section'
import { writing } from '@/data/writing'

export function Writing() {
  return (
    <Section id="writing" index="05" label="Writing" title="Writing & teaching">
      {writing.length ? (
        <div className="log-list">
          {writing.map((item) => (
            <a className="log-row" href={item.url} target="_blank" rel="noreferrer" key={item.title}>
              <span className="log-meta log-platform">
                <BrandIcon brand={item.platform === 'LinkedIn' ? 'linkedin' : 'instagram'} width={14} height={14} />
                {item.platform} · {item.date}
              </span>
              <div>
                <h3 className="log-title">{item.title}</h3>
                <p className="log-text">{item.excerpt}</p>
              </div>
              <ArrowUpRight className="log-arrow" size={20} aria-hidden="true" />
            </a>
          ))}
        </div>
      ) : (
        <p className="fallback">New notes are in progress.</p>
      )}
    </Section>
  )
}
