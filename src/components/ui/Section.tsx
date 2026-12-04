import type { ReactNode } from 'react'
import { navLinks } from '@/data/nav'
import { Reveal } from '@/components/ui/Reveal'

type Props = { id: string; title: string; subtitle?: string; children: ReactNode }

export function Section({ id, title, subtitle, children }: Props) {
  const roman = navLinks.find((link) => link.id === id)?.index ?? ''
  return (
    <section className="section" id={id} aria-labelledby={`${id}-title`}>
      <div className="wrap">
        <Reveal>
          <header className="section-head">
            <span className="roman">{roman}</span>
            <h2 className="section-title" id={`${id}-title`}>{title}</h2>
            {subtitle && <p className="section-sub">{subtitle}</p>}
          </header>
        </Reveal>
        <Reveal delay={90}>{children}</Reveal>
      </div>
    </section>
  )
}
