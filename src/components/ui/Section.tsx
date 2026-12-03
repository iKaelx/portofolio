import type { ReactNode } from 'react'
import { Reveal } from '@/components/ui/Reveal'

type Props = { id: string; index: string; label: string; title: string; children: ReactNode }

export function Section({ id, index, label, title, children }: Props) {
  return (
    <section className="section" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap section-grid">
        <p className="section-aside"><b>{index}</b><span>{label}</span></p>
        <div>
          <Reveal><h2 className="section-title" id={`${id}-title`}>{title}</h2></Reveal>
          <div className="section-body"><Reveal delay={90}>{children}</Reveal></div>
        </div>
      </div>
    </section>
  )
}
